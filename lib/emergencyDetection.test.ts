import { beforeEach, describe, expect, it, vi } from 'vitest'
import { pregnancyChatAgent } from './chatAgent'
import { detectEmergency } from './emergencyDetection'
import { checkSafety } from './safetyGuardrails'

const generateContent = vi.hoisted(() => vi.fn())

vi.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: class {
    getGenerativeModel() {
      return { generateContent }
    }
  }
}))

// The banner uses detectEmergency and the reply uses checkSafety, so both must agree.
function expectEmergency(message: string, expected: boolean, week?: number) {
  expect({
    banner: detectEmergency(message, week) !== null,
    reply: checkSafety(message, week).isEmergency
  }).toEqual({ banner: expected, reply: expected })
}

describe('emergencies reported in #11', () => {
  it.each([
    'I am bleeding heavily',
    'baby is not moving',
    "my baby hasn't moved since morning",
    'I cannot breathe',
    'I had a convulsion',
    'blurry vision and swollen face'
  ])('detects: %s', message => {
    expectEmergency(message, true)
  })
})

describe('false alarms reported in #11', () => {
  it.each([
    'no contractions yet, is that normal?',
    'which hospital bag should I pack?'
  ])('does not alert: %s', message => {
    expectEmergency(message, false)
  })
})

describe('emergencies already caught by at least one of the old lists', () => {
  it.each([
    'I have heavy bleeding',
    'I have severe bleeding',
    'I have severe pain',
    'I have chest pain',
    'I have a severe headache',
    'I have vision changes',
    'I have blurred vision',
    'I have difficulty breathing',
    'I have a high fever',
    'my water broke',
    'I am having contractions',
    'there is no fetal movement',
    'I am vomiting blood',
    'I had a seizure',
    'I think this is a stroke',
    'she is unconscious',
    'call an ambulance'
  ])('still detects: %s', message => {
    expectEmergency(message, true)
  })
})

describe('negation and apostrophes', () => {
  it.each([
    'there is no movement today',
    'no contractions, but I am bleeding heavily',
    "I can't breathe",
    'I can’t breathe',
    'my baby hasn’t moved since morning'
  ])('detects: %s', message => {
    expectEmergency(message, true)
  })
})

describe('everyday questions', () => {
  it.each([
    'When should I go to the hospital?',
    'Is it normal to have back pain?',
    'Why do I need a lot of blood tests?',
    'There is a faint line on my pregnancy test',
    'Can I take medicine for hay fever?',
    'I have no pain and no bleeding',
    'Can I take my life insurance papers to the clinic?',
    'My baby is moving a lot today'
  ])('does not alert: %s', message => {
    expectEmergency(message, false)
  })
})

describe('wording that must still alert', () => {
  it.each([
    "I haven't had severe pain like this before",
    "I can't feel the baby",
    'the baby stopped kicking',
    'My baby is 30 weeks. Hasnt moved since morning',
    'headache that will not go away',
    'I am bleeding and it won’t stop',
    'my waters have broken',
    'please call 112'
  ])('detects: %s', message => {
    expectEmergency(message, true)
  })
})

describe('pregnancy week', () => {
  it.each([
    [8, false],
    [20, true],
    [36, true]
  ])('bleeding at week %i alerts: %s', (week, expected) => {
    expectEmergency('I am bleeding', expected, week)
  })
})

describe('emergency messages', () => {
  it('gives 112 for a medical emergency', () => {
    const message = checkSafety('I have heavy bleeding').emergencyMessage

    expect(message).toContain('112')
    expect(message).not.toContain('911')
  })

  it.each([
    'I want to end my life',
    'I want to kill myself',
    'I am thinking about hurting myself',
    'I don’t want to live anymore',
    'I have thoughts of harming my baby'
  ])('gives a crisis response, not the medical one: %s', message => {
    expectEmergency(message, true)

    const response = checkSafety(message).emergencyMessage
    expect(response).toContain('112')
    expect(response).toContain('14416')
    expect(response).not.toContain('vaginal bleeding')
  })

  it.each([
    'my back is killing me',
    "I don't want to harm my baby by eating fish",
    'I am scared, I do not want to die',
    'I want to take my life back after birth'
  ])('does not give the crisis response: %s', message => {
    expect(detectEmergency(message)).not.toBe('self-harm')
  })
})

describe('chat reply', () => {
  beforeEach(() => {
    generateContent.mockReset().mockResolvedValue({ response: { text: () => 'Model answer.' } })
  })

  it('uses the pregnancy week when checking safety', async () => {
    const result = await pregnancyChatAgent.processMessage('I have severe back pain', {
      pregnancyWeek: 20,
      conversationHistory: []
    })

    expect(result.isEmergency).toBe(true)
    expect(result.response).toContain('EMERGENCY')
  })

  it.each([
    ['I am bleeding heavily', '112'],
    ['I want to end my life', '14416']
  ])('still gives emergency guidance when the AI fails: %s', async (message, number) => {
    generateContent.mockRejectedValue(new Error('AI is down'))

    const result = await pregnancyChatAgent.processMessage(message, { conversationHistory: [] })

    expect(result.isEmergency).toBe(true)
    expect(result.response).toContain(number)
  })

  it('still reports an error when the AI fails on an ordinary question', async () => {
    generateContent.mockRejectedValue(new Error('AI is down'))

    await expect(
      pregnancyChatAgent.processMessage('What should I eat?', { conversationHistory: [] })
    ).rejects.toThrow('Failed to process message')
  })
})
