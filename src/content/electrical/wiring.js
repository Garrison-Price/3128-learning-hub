const wiring = {
  id: 'wiring',
  title: 'Wiring & Safety',
  description: 'Wire gauges, color conventions, connectors, and safe wiring practices.',
  blocks: [
    {
      type: 'text',
      html: `
        <h2>Introduction to FRC Wiring</h2>
        <p>Reliable wiring is the foundation of a working robot. A single bad connection can cause your robot to shut down mid-match, behave erratically, or in the worst case, create a fire hazard. This section covers the fundamentals that every electrical team member should know cold.</p>
        <h2>Wire Gauge (AWG)</h2>
        <p>Wire is sized using the <strong>American Wire Gauge (AWG)</strong> system. The critical rule: <strong>a higher AWG number means a thinner wire</strong>. This is counterintuitive, so memorize it early.</p>
        <p>Thicker wires can carry more current (amperes) before overheating. Using wire that is too thin for a given load will cause the insulation to melt and can start a fire. Always consult the robot wiring guide for the correct gauge.</p>
      `,
    },
    {
      type: 'table',
      headers: ['Wire Gauge (AWG)', 'Typical Use in FRC', 'Max Current (approx.)'],
      rows: [
        ['6 AWG', 'Main battery cable, main breaker, PDP power ports', '~75–100 A'],
        ['10 AWG', 'High-current motor outputs (CIM, Falcon), compressors', '~40–55 A'],
        ['12 AWG', 'Mid-current motors, VRM input', '~25–35 A'],
        ['18 AWG', 'Low-current devices: sensors, solenoids, PWM servo power', '~5–10 A'],
        ['22 AWG', 'Signal wires: PWM, CAN, I²C, encoder', '~1–3 A'],
      ],
    },
    {
      type: 'quiz',
      id: 'elec-wiring-q1',
      question: 'You are wiring a Falcon 500 motor controller that can draw up to 40 A. Which wire gauge is most appropriate for the power leads?',
      options: ['22 AWG', '18 AWG', '10 AWG', '6 AWG'],
      correctIndex: 2,
      explanation: '10 AWG is rated for ~40–55 A and is the standard for high-current motor outputs. 22 AWG and 18 AWG are far too thin and would overheat. 6 AWG is overkill and mechanically difficult to route to a motor controller.',
    },
    {
      type: 'text',
      html: `
        <h2>Wire Color Conventions</h2>
        <p>FRC enforces strict color conventions for power wiring. These conventions are not just helpful — they are required by the rules and enforced at inspection.</p>
        <ul>
          <li><strong>Red</strong> — positive (+) power</li>
          <li><strong>Black</strong> — negative (−) / ground</li>
          <li><strong>Yellow/Green</strong> — CAN bus (CANH = yellow, CANL = green)</li>
          <li><strong>White/Black striped or other</strong> — signal wires (convention varies, but must be clearly labeled)</li>
        </ul>
        <p>Never use red wire for a ground or black wire for a positive connection. Inspectors will flag this, and it creates serious confusion during troubleshooting.</p>
      `,
    },
    {
      type: 'quiz',
      id: 'elec-wiring-q2',
      question: 'During inspection, a judge notices that a robot has black wire connected to the positive terminal of the battery and red wire on the negative. What is the most likely outcome?',
      options: [
        'Nothing — colors are just a suggestion',
        'The robot passes inspection but gets a warning',
        'The robot fails inspection and must be corrected before competing',
        'The robot is disqualified from the event',
      ],
      correctIndex: 2,
      explanation: 'Reversed wire colors violate the FRC robot construction rules. The robot will fail inspection and the team must re-wire it correctly before they are allowed to compete. Safety inspectors take wiring conventions seriously because they prevent mistakes during high-pressure pit repairs.',
    },
    {
      type: 'text',
      html: `
        <h2>Connectors</h2>
        <p>The right connector ensures a low-resistance, mechanically secure connection. The most common connectors you will encounter in FRC:</p>
        <h3>Anderson Powerpole</h3>
        <p>The standard for all high-current power connections in FRC (battery terminals, PDP ports, motor controller inputs). Powerpoles are genderless — either end can mate with the other — and are crimped onto the wire, not soldered. Proper crimping requires a dedicated ratcheting crimp tool; a poor crimp will cause intermittent connections and voltage drops.</p>
        <h3>Ring Terminals</h3>
        <p>Used on threaded studs: the main breaker, the battery terminals on older robots, and the PDP/PDH studs. Ring terminals are also crimped. Always match terminal size to both the wire gauge and the bolt/stud diameter.</p>
        <h3>Wago / Weidmuller Connectors</h3>
        <p>The Power Distribution Panel (PDP) uses Weidmuller push-in connectors for the numbered breaker ports. The Power Distribution Hub (PDH) uses spring-cage connectors. Both require a flat-head screwdriver to insert the wire. Strip exactly the right amount of insulation — too little and the wire won't seat; too much and bare wire is exposed.</p>
      `,
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/terminal-lug-REV.jpg',
      alt: 'Battery cable terminals with ring lugs crimped on',
      caption: 'Ring terminal lugs crimped onto the main battery cables — these bolt directly to the main breaker studs.',
      size: 'medium',
    },
    {
      type: 'callout',
      variant: 'warning',
      html: '<strong>Always use a ratcheting crimp tool</strong> for Anderson Powerpole connectors. Pliers produce uneven crimps that appear correct but fail under vibration. A bad crimp on a drive motor can drop the robot voltage and trigger a brownout mid-match.',
    },
    {
      type: 'quiz',
      id: 'elec-wiring-q3',
      question: 'What is the correct tool to use when crimping an Anderson Powerpole connector?',
      options: [
        'Needle-nose pliers',
        'A ratcheting crimp tool',
        'A soldering iron',
        'Wire strippers',
      ],
      correctIndex: 1,
      explanation: 'A ratcheting crimp tool applies consistent, full-cycle pressure that cold-welds the connector to the wire. Pliers produce inconsistent crimps. Soldering power connectors is generally discouraged in FRC because solder can wick into the strands and make the wire brittle at the crimp point.',
    },
    {
      type: 'text',
      html: `
        <h2>Strain Relief & Cable Management</h2>
        <p>Even a perfect crimp can fail if the wire is free to flex at the connector. <strong>Strain relief</strong> means mechanically securing the cable so that pulling or vibration forces are absorbed by the mount, not the connection.</p>
        <p>Use cable ties (zip ties), Velcro straps, or cable clamps to anchor wires to the frame every 6–12 inches. This is not just tidiness — loose wires are the leading cause of robot failures at competition. A wire that vibrates loose in a match is a match you lose.</p>
      `,
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/zipties-kitbot.jpg',
      alt: 'Wires secured with zip ties along a robot frame',
      caption: 'Zip ties bundle and anchor wires to the frame, preventing vibration from fatiguing connections.',
      size: 'medium',
    },
    {
      type: 'callout',
      variant: 'danger',
      html: '<strong>Before working on robot electronics: disconnect the battery.</strong> FRC robots run on 12V at potentially hundreds of amps. A short across the main terminals can instantly weld a screwdriver to the battery, cause severe burns, and destroy electronics. Treat every robot as energized until you personally confirm the battery is disconnected.',
    },
    {
      type: 'quiz',
      id: 'elec-wiring-q4',
      question: 'Why is cable strain relief important on a competition robot?',
      options: [
        'It makes the wiring look cleaner for judges',
        'It prevents connectors from pulling loose due to robot vibration and impacts',
        'It reduces the electrical resistance of the wire',
        'It is required for passing weight inspections',
      ],
      correctIndex: 1,
      explanation: 'Strain relief prevents mechanical stress from reaching the electrical connection point. During a match, robots experience significant vibration and impacts. Without strain relief, repeated flexing at connectors will eventually cause them to pull loose or fatigue, resulting in an intermittent connection or open circuit.',
    },
  ],
}

export default wiring
