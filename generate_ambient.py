import wave, struct, math, random

sampleRate = 44100
duration = 20
numSamples = sampleRate * duration

with wave.open('ambient.wav', 'w') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(sampleRate)
    for i in range(numSamples):
        t = i / sampleRate
        val = 0.0
        # Much louder ambient drone
        val += math.sin(2 * math.pi * 110.0 * t) * 0.35
        val += math.sin(2 * math.pi * 164.81 * t) * 0.30
        val += math.sin(2 * math.pi * 196.0 * t) * 0.25
        val += math.sin(2 * math.pi * 55.0 * t) * 0.40
        val += math.sin(2 * math.pi * 82.41 * t) * 0.30
        val += math.sin(2 * math.pi * 130.81 * t) * 0.20
        # Slow beating/tremolo
        tremolo = 0.6 + 0.4 * math.sin(2 * math.pi * 0.08 * t)
        val *= tremolo
        # Slight noise texture
        val += (random.random() - 0.5) * 0.04
        # Clip safely
        val = max(-0.95, min(0.95, val))
        sample = int(val * 32767)
        w.writeframes(struct.pack('<hh', sample, sample))

print('ambient.wav generated successfully (louder version)')

