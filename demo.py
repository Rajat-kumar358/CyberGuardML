import json
from datetime import datetime, timedelta
import random

print("🎬 Generating demo threat data...")

threats = []
attack_types = ['DoS', 'Probe', 'R2L', 'U2R', 'Normal']
severities = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']

for i in range(10):
    threat = {
        'id': i+1,
        'type': random.choice(attack_types),
        'severity': random.choice(severities),
        'src_ip': f"192.168.{random.randint(1,255)}.{random.randint(1,255)}",
        'dst_ip': f"10.0.0.{random.randint(1,255)}",
        'packets': random.randint(50, 5000),
        'time': (datetime.now() - timedelta(minutes=random.randint(0, 60))).strftime('%H:%M:%S'),
        'status': random.choice(['BLOCKED', 'DETECTED', 'QUARANTINED', 'MONITORED'])
    }
    threats.append(threat)

# Save demo data
with open('demo_threats.json', 'w') as f:
    json.dump(threats, f, indent=2)

print(f"✅ {len(threats)} demo threats generated")
print("📄 Saved to: demo_threats.json")

# Sample packet
sample_packet = {
    'duration': 0,
    'src_bytes': 181,
    'dst_bytes': 545,
    'count': 8,
    'srv_count': 5
}

with open('sample_packet.json', 'w') as f:
    json.dump(sample_packet, f, indent=2)

print("✅ Sample packet generated")
