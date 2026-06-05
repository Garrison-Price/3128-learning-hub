const powerDistribution = {
  id: 'power-distribution',
  title: 'Power Distribution',
  description: 'Main breaker, PDP vs PDH, breaker sizing, and voltage brownouts.',
  blocks: [
    {
      type: 'text',
      html: `
        <h2>The Robot Power System</h2>
        <p>Every FRC robot runs on a single 12V sealed lead-acid or lithium iron phosphate (LiFePO₄) battery. Power flows from the battery through the <strong>main breaker</strong>, into the <strong>power distribution board</strong>, and out to every motor controller, computer, and sensor on the robot.</p>
        <p>Understanding this chain is critical. When something loses power, you need to be able to trace exactly where the break occurred — at the battery, the main breaker, the distribution board, or downstream.</p>
        <h2>The Main Breaker</h2>
        <p>The main breaker is a <strong>120 A auto-reset circuit breaker</strong> that serves two purposes:</p>
        <ul>
          <li><strong>Emergency shutoff</strong> — it must be reachable by a referee to cut power instantly</li>
          <li><strong>Overcurrent protection</strong> — if total current exceeds 120 A, it trips and can be reset by pressing the button</li>
        </ul>
        <p>The main breaker is always the first thing connected to the battery positive terminal. Its placement and accessibility are inspected at every competition.</p>
      `,
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/circuit-breaker.png',
      alt: '120A FRC main circuit breaker',
      caption: 'The 120A main breaker — the red button resets it after a trip. It must be externally accessible on the robot.',
      size: 'small',
    },
    {
      type: 'callout',
      variant: 'info',
      html: 'The main breaker must be mounted so a referee can reach and operate it quickly. If it is buried inside the robot or obstructed, you will fail inspection.',
    },
    {
      type: 'quiz',
      id: 'elec-pwr-q1',
      question: 'The main breaker trips during a match. What does this mean, and how do you fix it?',
      options: [
        'A fuse has blown — replace it after the match',
        'Total current draw exceeded 120 A; press the reset button to restore power',
        'The battery is dead — swap in a new one',
        'A motor controller has failed — inspect all controllers',
      ],
      correctIndex: 1,
      explanation: 'The main breaker is a resettable circuit breaker, not a fuse. When total current draw spikes above 120 A (common during hard defense or stall conditions), it trips to protect wiring. Pressing the red button resets it. If it trips repeatedly, the team needs to reduce current draw — usually through software current limits on motor controllers.',
    },
    {
      type: 'text',
      html: `
        <h2>Power Distribution Panel (PDP) vs. Power Distribution Hub (PDH)</h2>
        <p>FRC allows two power distribution devices. Both receive power from the main breaker and distribute it to the robot's components through individual breaker-protected ports.</p>
      `,
    },
    {
      type: 'table',
      headers: ['Feature', 'PDP (CTR Electronics)', 'PDH (REV Robotics)'],
      rows: [
        ['High-current ports', '16 breaker slots (40 A max each)', '20 breaker slots (40 A max each)'],
        ['Low-current outputs', '2× Weidmuller (VRM, PCM)', '3× small ports (switchable)'],
        ['Communication', 'CAN bus, USB', 'CAN bus, USB'],
        ['Current monitoring', 'Per-channel via CAN', 'Per-channel via CAN'],
        ['Max breaker size', '40 A per channel', '40 A per channel'],
        ['Connector type', 'Weidmuller push-in', 'Spring-cage (flat-head screwdriver)'],
      ],
    },
    {
      type: 'gallery',
      images: [
        {
          src: 'https://docs.wpilib.org/en/stable/_images/power-distribution-panel.png',
          alt: 'CTRE Power Distribution Panel (PDP)',
          caption: 'CTRE PDP',
        },
        {
          src: 'https://docs.wpilib.org/en/stable/_images/power-distribution-hub.png',
          alt: 'REV Power Distribution Hub (PDH)',
          caption: 'REV PDH',
        },
      ],
    },
    {
      type: 'text',
      html: `
        <h2>Breaker Sizing</h2>
        <p>Each port on the distribution board is protected by a snap-action circuit breaker (not a fuse). You must choose the right size breaker for each load. The rule of thumb: <strong>the breaker should be sized to protect the wire, not the device</strong>.</p>
        <p>That said, here are typical FRC breaker assignments:</p>
      `,
    },
    {
      type: 'table',
      headers: ['Device', 'Typical Breaker Size', 'Wire Gauge'],
      rows: [
        ['Drivetrain motors (Falcon/NEO)', '40 A', '10–12 AWG'],
        ['Arm/intake motors (smaller)', '30 A', '12 AWG'],
        ['Compressor', '20 A', '12 AWG'],
        ['roboRIO / VRM', '20 A', '18 AWG'],
        ['Radio / Ethernet switch', '10 A (on VRM)', '22 AWG'],
      ],
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/pdh-motor-power.jpg',
      alt: 'Motor power wires inserted into PDH breaker ports',
      caption: 'Motor power leads wired into PDH breaker slots. Each port has its own snap-action breaker protecting that circuit.',
      size: 'medium',
    },
    {
      type: 'quiz',
      id: 'elec-pwr-q2',
      question: 'You are wiring a pair of NEO 550 motors for a small intake mechanism. The motors are controlled by Spark MAX controllers. What breaker size is most appropriate for each Spark MAX power port?',
      options: ['10 A', '20 A', '30 A', '40 A'],
      correctIndex: 2,
      explanation: 'NEO 550 motors in a light mechanism typically see 15–25 A of current draw. A 30 A breaker provides adequate protection while giving headroom for startup current spikes. 40 A is typically reserved for drive motors. 10 A and 20 A would be too likely to nuisance-trip under normal intake stall conditions.',
    },
    {
      type: 'text',
      html: `
        <h2>Voltage Brownouts</h2>
        <p>A <strong>brownout</strong> occurs when the battery voltage drops below a critical threshold — typically ~6.8 V — under high current load. The roboRIO detects this and immediately cuts power to motor controllers to protect itself. The result: the robot's drive suddenly stops, and everything non-critical shuts off.</p>
        <p>Brownouts are caused by:</p>
        <ul>
          <li>A weak or partially-discharged battery</li>
          <li>Too many motors stalling simultaneously (like all drivetrain motors during a pushing match)</li>
          <li>Missing or undersized current limits in software</li>
          <li>Corroded battery terminals or loose connections adding resistance</li>
        </ul>
        <p>Prevention strategies include setting software current limits on all motor controllers, keeping batteries fully charged and rotating stock, and ensuring all terminal connections are tight and corrosion-free.</p>
      `,
    },
    {
      type: 'callout',
      variant: 'tip',
      html: '<strong>Pro tip:</strong> Monitor the battery voltage in your dashboard during practice matches. A fully charged battery starts at ~12.6 V. If you see it dropping below 11 V under normal driving, either the battery is weak or you have too much current draw. Address it before competition.',
    },
    {
      type: 'quiz',
      id: 'elec-pwr-q3',
      question: 'During a pushing match, your robot\'s drive cuts out completely for about one second, then comes back. What is the most likely cause?',
      options: [
        'A motor controller has overheated and entered thermal shutdown',
        'The roboRIO has lost its program',
        'A voltage brownout caused the roboRIO to cut power to motor controllers',
        'The radio has dropped connection',
      ],
      correctIndex: 2,
      explanation: 'This is a classic brownout signature: sudden drive cutout during high-current activity (pushing), followed by automatic recovery. The roboRIO cuts motor controller power at ~6.8 V to protect itself, then restores it once voltage recovers. The fix is software current limiting on drive motors to prevent the stall current spike from being so severe.',
    },
  ],
}

export default powerDistribution
