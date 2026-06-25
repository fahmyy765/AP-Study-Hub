// AP Chemistry sample content. Replace or expand these units with your own
// material — every page on the site reads from this file.

export const chemistry = {
  key: 'chemistry',
  units: [
    {
      id: 'atomic-structure',
      number: 1,
      visuals: [
        { id: 'periodic-table', component: 'PeriodicTable', title: 'Periodic Table', caption: 'Click any element to see its details.' },
      ],
      title: 'Atomic Structure & Properties',
      bigIdea: 'The structure of atoms — especially their electrons — explains the patterns in the periodic table.',
      summary:
        'The mole and molar mass, subatomic particles and isotopes, electron configuration, and the periodic trends that follow.',
      articles: [
        {
          id: 'mole-molar-mass',
          title: 'The Mole & Molar Mass',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Counting with the mole',
              paragraphs: [
                'Atoms are far too small to count one by one, so chemists use the mole. One mole is 6.022 x 10^23 particles (Avogadro’s number) — a fixed count, like a “dozen” but enormous.',
                'Molar mass (g/mol) is the mass of one mole of a substance. You find it by adding the atomic masses from the periodic table. For water (H2O): 2(1.01) + 16.00 ≈ 18.02 g/mol.',
              ],
            },
            {
              heading: 'Percent composition',
              paragraphs: [
                'Percent composition tells you what fraction of a compound’s mass comes from each element: (mass of element in 1 mole ÷ molar mass) x 100%.',
                'These mole–mass conversions are the foundation for stoichiometry, where they let you relate amounts of reactants and products.',
              ],
            },
          ],
        },
        {
          id: 'particles-isotopes',
          title: 'Subatomic Particles & Isotopes',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Protons, neutrons, electrons',
              paragraphs: [
                'Atoms are built from protons (positive) and neutrons (neutral) in the dense nucleus, and electrons (negative) in orbitals around it. The atomic number (Z) is the number of protons and defines the element.',
                'The mass number is protons plus neutrons. A neutral atom has equal protons and electrons; gaining or losing electrons makes an ion (negative if it gains, positive if it loses).',
              ],
            },
            {
              heading: 'Isotopes and average atomic mass',
              paragraphs: [
                'Isotopes are atoms of one element with different neutron counts — same Z, different mass number (for example, carbon-12 and carbon-14).',
                'The atomic mass on the periodic table is the weighted average of an element’s isotopes, weighted by natural abundance. Mass spectrometry measures those masses and abundances.',
              ],
            },
          ],
        },
        {
          id: 'electron-configuration',
          title: 'Electron Configuration',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'Filling orbitals',
              paragraphs: [
                'Electrons occupy orbitals (s, p, d, f) in order of increasing energy, following the Aufbau principle, the Pauli exclusion principle (max 2 electrons per orbital), and Hund’s rule (fill empty orbitals singly first).',
                'A configuration like oxygen’s 1s2 2s2 2p4 shows where the electrons are. The outermost (valence) electrons determine how an element reacts.',
              ],
            },
            {
              heading: 'Photoelectron spectroscopy (PES)',
              paragraphs: [
                'PES measures the energy needed to remove electrons from each subshell. Each peak corresponds to a subshell: its position shows how tightly those electrons are held, and its height shows how many electrons are there.',
                'PES is direct evidence for the shell-and-subshell model of the atom.',
              ],
            },
          ],
        },
        {
          id: 'periodic-trends',
          title: 'Periodic Trends',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Coulomb’s law and the trends',
              paragraphs: [
                'Most periodic trends come down to Coulomb’s law: the attraction between the positive nucleus and the electrons. Higher nuclear charge and shorter distance mean stronger attraction.',
                'Across a period, more protons pull electrons in tighter; down a group, electrons are in higher shells, farther out.',
              ],
            },
            {
              heading: 'Radius, ionization energy, electronegativity',
              paragraphs: [
                'Atomic radius decreases across a period and increases down a group. Ionization energy (the energy to remove an electron) and electronegativity (the pull on shared electrons) do the opposite — they increase across a period and decrease down a group.',
                'These trends explain why metals (left side) lose electrons easily and nonmetals (upper right) attract them strongly.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'flashcard', icon: '🔢', title: 'Quick check', front: 'What is a mole?', back: 'One mole is 6.022 x 10^23 particles (Avogadro’s number) — a fixed count that links numbers of particles to a measurable mass.' },
        { type: 'match', icon: '🎯', title: 'Drag & drop: particles', prompt: 'Match each particle to its charge and location.', pairs: [
          { term: 'Proton', match: 'Positive — in the nucleus' },
          { term: 'Neutron', match: 'Neutral — in the nucleus' },
          { term: 'Electron', match: 'Negative — in orbitals' },
        ] },
        { type: 'flashcard', icon: '⚛️', title: 'Quick check', front: 'What makes two atoms isotopes?', back: 'Same number of protons (same element) but different numbers of neutrons, so different mass numbers.' },
        { type: 'text', icon: '⚖️', title: 'Average atomic mass', body: 'The mass on the periodic table is the abundance-weighted average of an element’s isotopes — measured with mass spectrometry.' },
        { type: 'reveal', icon: '🪜', title: 'Filling orbitals', intro: 'Three rules for electron configuration. Tap to reveal:', points: [
          'Aufbau — fill lowest-energy orbitals first.',
          'Pauli — at most 2 electrons per orbital.',
          'Hund — fill empty orbitals singly before pairing.',
        ] },
        { type: 'text', icon: '📈', title: 'PES', body: 'Photoelectron spectroscopy shows peaks for each subshell — position = how tightly held, height = how many electrons.' },
        { type: 'reveal', icon: '↔️', title: 'Periodic trends', intro: 'Tap to reveal how each trend changes ACROSS a period (left → right):', points: [
          'Atomic radius decreases.',
          'Ionization energy increases.',
          'Electronegativity increases.',
        ] },
        { type: 'match', icon: '🧩', title: 'Drag & drop: trend directions', prompt: 'Match each trend to how it changes DOWN a group.', pairs: [
          { term: 'Atomic radius', match: 'Increases' },
          { term: 'Ionization energy', match: 'Decreases' },
          { term: 'Electronegativity', match: 'Decreases' },
        ] },
        { type: 'flashcard', icon: '🧲', title: 'Quick check', front: 'Why do these trends happen?', back: 'Coulomb’s law: attraction depends on nuclear charge and distance. More protons pull electrons tighter; higher shells sit farther out.' },
        { type: 'text', icon: '🎉', title: 'Unit 1 wrap-up', body: 'Atomic structure — especially electron arrangement — is what gives the periodic table its repeating patterns.' },
      ],
      quizzes: [
        {
          id: 'atoms-isotopes-moles',
          title: 'Atoms, Isotopes & Moles',
          questions: [
            { question: 'The atomic number of an element equals its number of:', options: ['Neutrons', 'Protons', 'Electrons plus neutrons', 'Protons plus neutrons'], answer: 1, explanation: 'The atomic number (Z) is the number of protons, which defines the element.' },
            { question: 'Two atoms with the same protons but different neutrons are:', options: ['Ions', 'Isotopes', 'Isomers', 'Allotropes'], answer: 1, explanation: 'Isotopes share an atomic number but differ in mass number.' },
            { question: 'How many particles are in one mole?', options: ['3.14 x 10^23', '6.022 x 10^23', '1.602 x 10^-19', '9.81 x 10^23'], answer: 1, explanation: 'Avogadro’s number is 6.022 x 10^23 particles per mole.' },
            { question: 'The atomic mass on the periodic table is:', options: ['The most common isotope’s mass', 'A weighted average of all natural isotopes', 'The number of protons', 'The number of neutrons'], answer: 1, explanation: 'It averages the isotope masses weighted by natural abundance.' },
            { question: 'An atom that has lost an electron is a:', options: ['Negative ion', 'Positive ion', 'Isotope', 'Neutron'], answer: 1, explanation: 'Losing a negative electron leaves a net positive charge — a cation.' },
          ],
        },
        {
          id: 'config-trends',
          title: 'Electron Config & Periodic Trends',
          questions: [
            { question: 'The maximum number of electrons in a single orbital is:', options: ['1', '2', '6', '8'], answer: 1, explanation: 'The Pauli exclusion principle limits each orbital to 2 electrons.' },
            { question: 'Across a period (left to right), atomic radius generally:', options: ['Increases', 'Decreases', 'Stays the same', 'Doubles'], answer: 1, explanation: 'More protons pull the electrons in tighter, shrinking the radius.' },
            { question: 'Ionization energy is the energy required to:', options: ['Add an electron', 'Remove an electron', 'Add a proton', 'Break a bond'], answer: 1, explanation: 'Ionization energy removes an electron from an atom.' },
            { question: 'Electronegativity is highest:', options: ['Bottom-left of the table', 'Upper-right (excluding noble gases)', 'In the middle', 'For metals'], answer: 1, explanation: 'Electronegativity increases up and to the right; fluorine is the highest.' },
            { question: 'Periodic trends are largely explained by:', options: ['Coulomb’s law', 'The ideal gas law', 'Le Châtelier’s principle', 'Hess’s law'], answer: 0, explanation: 'Coulomb’s law (nuclear charge and distance) underlies the trends.' },
          ],
        },
      ],
      videos: [
        { id: 'atomic-structure-vid', title: 'Atomic Structure & Isotopes', description: 'Protons, neutrons, electrons, and isotopes.', type: 'search', src: 'atomic structure protons neutrons electrons isotopes' },
        { id: 'electron-config-vid', title: 'Electron Configuration', description: 'How electrons fill orbitals.', type: 'search', src: 'electron configuration tutorial chemistry' },
        { id: 'periodic-trends-vid', title: 'Periodic Trends', description: 'Atomic radius, ionization energy, and electronegativity.', type: 'search', src: 'periodic trends atomic radius ionization energy electronegativity' },
      ],
    },
    {
      id: 'compound-structure',
      number: 2,
      visuals: [
        { id: 'bonding', component: 'Bonding', title: 'Types of Chemical Bonds', caption: 'Click ionic, covalent, or metallic to see how each bond works.' },
      ],
      title: 'Compound Structure & Bonding',
      bigIdea: 'How atoms bond determines a compound’s shape, polarity, and properties.',
      summary:
        'Ionic, covalent, and metallic bonds; Lewis structures and molecular shapes (VSEPR); polarity; and the properties of different solids.',
      articles: [
        {
          id: 'types-of-bonds',
          title: 'Types of Bonds',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Three ways atoms bond',
              paragraphs: [
                'Ionic bonds form when a metal transfers electrons to a nonmetal, creating positive and negative ions that attract. Covalent bonds form when two nonmetals share electrons. Metallic bonds occur among metal atoms that pool their electrons.',
                'The bigger the electronegativity difference between two atoms, the more ionic the bond. A small difference gives a covalent bond; a moderate one gives a polar covalent bond.',
              ],
            },
          ],
        },
        {
          id: 'lewis-vsepr',
          title: 'Lewis Structures & VSEPR',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'Lewis structures',
              paragraphs: [
                'A Lewis structure shows how valence electrons are arranged — as bonds (shared pairs) and lone pairs. Most atoms aim for an octet (eight valence electrons), with hydrogen happy at two.',
              ],
            },
            {
              heading: 'VSEPR shapes',
              paragraphs: [
                'VSEPR theory says electron domains around a central atom spread out as far apart as possible. Two domains give a linear shape, three give trigonal planar, and four give tetrahedral.',
                'Lone pairs push harder than bonds, bending shapes — which is why water (two bonds, two lone pairs) is bent rather than linear.',
              ],
            },
          ],
        },
        {
          id: 'polarity',
          title: 'Polarity',
          readingTime: '4 min read',
          sections: [
            {
              heading: 'Polar bonds and polar molecules',
              paragraphs: [
                'A bond is polar when electrons are shared unequally (different electronegativities). Whether the whole molecule is polar also depends on its shape.',
                'CO2 has polar bonds but is linear and symmetric, so the dipoles cancel — it is nonpolar. Water has polar bonds and a bent shape, so the dipoles add up — it is polar.',
              ],
            },
          ],
        },
        {
          id: 'solids',
          title: 'Properties of Solids',
          readingTime: '4 min read',
          sections: [
            {
              heading: 'Structure determines properties',
              paragraphs: [
                'Ionic solids have high melting points and conduct electricity when melted or dissolved (the ions become free to move). Molecular covalent solids have low melting points because only weak forces hold the molecules together.',
                'Covalent network solids (like diamond) have extremely high melting points because every atom is bonded. Metallic solids conduct electricity and are malleable thanks to their mobile electrons.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'match', icon: '🎯', title: 'Drag & drop: bond types', prompt: 'Match each bond to how it works.', pairs: [
          { term: 'Ionic bond', match: 'Metal transfers electrons to nonmetal' },
          { term: 'Covalent bond', match: 'Nonmetals share electrons' },
          { term: 'Metallic bond', match: 'Metal ions in a sea of electrons' },
        ] },
        { type: 'flashcard', icon: '🧲', title: 'Quick check', front: 'What decides if a bond is ionic or covalent?', back: 'The electronegativity difference: a large difference gives an ionic bond, a small one gives a covalent bond, and a moderate one gives a polar covalent bond.' },
        { type: 'reveal', icon: '📐', title: 'VSEPR shapes', intro: 'Electron domains spread out. Tap to reveal:', points: [
          '2 domains → linear.',
          '3 domains → trigonal planar.',
          '4 domains → tetrahedral.',
          'Lone pairs bend the shape (water is bent).',
        ] },
        { type: 'flashcard', icon: '🔵', title: 'Quick check', front: 'Why is CO2 nonpolar but water polar?', back: 'CO2 is linear and symmetric, so its bond dipoles cancel. Water is bent, so its dipoles add up — making it polar.' },
        { type: 'text', icon: '✏️', title: 'Lewis structures', body: 'Lewis structures show valence electrons as bonds and lone pairs. Most atoms aim for an octet (8); hydrogen aims for 2.' },
        { type: 'match', icon: '🧩', title: 'Drag & drop: solids', prompt: 'Match each solid type to a property.', pairs: [
          { term: 'Ionic solid', match: 'High melting; conducts when molten' },
          { term: 'Molecular solid', match: 'Low melting point' },
          { term: 'Covalent network', match: 'Very high melting (diamond)' },
          { term: 'Metallic solid', match: 'Conducts; malleable' },
        ] },
        { type: 'reveal', icon: '⚡', title: 'Why metals conduct', intro: 'Tap to reveal:', points: [
          'Metal atoms share a “sea” of mobile electrons.',
          'Those free electrons carry charge → conductivity.',
          'Layers can slide → metals are malleable.',
        ] },
        { type: 'flashcard', icon: '💧', title: 'Quick check', front: 'What shape does water have, and why?', back: 'Bent. Oxygen has two bonds and two lone pairs; the lone pairs push the bonds down to about 104.5°.' },
        { type: 'text', icon: '🔗', title: 'Polar covalent', body: 'When electrons are shared unequally, one end is slightly negative and the other slightly positive — a polar bond.' },
        { type: 'text', icon: '🎉', title: 'Unit 2 wrap-up', body: 'Bond type and molecular shape set a compound’s polarity and its physical properties.' },
      ],
      quizzes: [
        {
          id: 'bonding-lewis',
          title: 'Bonding & Lewis Structures',
          questions: [
            { question: 'An ionic bond typically forms between:', options: ['Two nonmetals', 'A metal and a nonmetal', 'Two metals', 'Two noble gases'], answer: 1, explanation: 'A metal transfers electrons to a nonmetal, forming oppositely charged ions.' },
            { question: 'In a covalent bond, electrons are:', options: ['Transferred', 'Shared', 'Destroyed', 'Ignored'], answer: 1, explanation: 'Covalent bonds form when nonmetals share electrons.' },
            { question: 'Most atoms in a Lewis structure aim for:', options: ['Two valence electrons', 'An octet (eight)', 'Zero electrons', 'Eighteen electrons'], answer: 1, explanation: 'The octet rule: most atoms are stable with eight valence electrons (H aims for 2).' },
            { question: 'A large electronegativity difference between two atoms produces a bond that is more:', options: ['Metallic', 'Ionic', 'Nonpolar', 'Network'], answer: 1, explanation: 'A large difference means electrons are transferred — an ionic bond.' },
            { question: 'The metallic bonding model features:', options: ['Shared lone pairs', 'A sea of mobile electrons', 'Transferred protons', 'Fixed electrons'], answer: 1, explanation: 'Metal ions sit in a shared sea of delocalized electrons.' },
          ],
        },
        {
          id: 'geometry-polarity',
          title: 'Geometry, Polarity & Solids',
          questions: [
            { question: 'Four electron domains around a central atom give what shape?', options: ['Linear', 'Trigonal planar', 'Tetrahedral', 'Bent'], answer: 2, explanation: 'Four domains spread to about 109.5° — tetrahedral.' },
            { question: 'Why is CO2 nonpolar despite having polar bonds?', options: ['It has no dipoles', 'It is linear and symmetric, so dipoles cancel', 'It is ionic', 'It has lone pairs on carbon'], answer: 1, explanation: 'The symmetric linear shape makes the two bond dipoles cancel.' },
            { question: 'Which solid has the highest melting point?', options: ['Molecular solid', 'Ionic solid', 'Covalent network solid', 'They are equal'], answer: 2, explanation: 'Covalent network solids (like diamond) bond every atom, giving very high melting points.' },
            { question: 'Ionic compounds conduct electricity when:', options: ['Solid', 'Melted or dissolved', 'Frozen', 'Never'], answer: 1, explanation: 'Melting or dissolving frees the ions to move and carry charge.' },
            { question: 'A molecule is polar overall when:', options: ['It has only nonpolar bonds', 'Its bond dipoles do not cancel', 'It is symmetric', 'It is a noble gas'], answer: 1, explanation: 'Polar bonds plus an asymmetric shape give a net molecular dipole.' },
          ],
        },
      ],
      videos: [
        { id: 'bond-types-vid', title: 'Types of Chemical Bonds', description: 'Ionic, covalent, and metallic bonding.', type: 'search', src: 'ionic covalent metallic bonds chemistry' },
        { id: 'vsepr-vid', title: 'VSEPR & Molecular Geometry', description: 'How electron domains set molecular shapes.', type: 'search', src: 'VSEPR molecular geometry tutorial' },
        { id: 'polarity-vid', title: 'Molecular Polarity', description: 'How shape and electronegativity make molecules polar or nonpolar.', type: 'search', src: 'molecular polarity polar nonpolar molecules' },
      ],
    },
    {
      id: 'intermolecular-forces',
      number: 3,
      visuals: [
        { id: 'imf', component: 'IMF', title: 'Intermolecular Forces', caption: 'Click each force to compare their strengths.' },
      ],
      title: 'Intermolecular Forces & Properties',
      bigIdea: 'The forces between molecules explain the properties of liquids, solids, solutions, and gases.',
      summary:
        'Intermolecular forces and how they set physical properties, solutions and solubility, and the behavior of gases.',
      articles: [
        {
          id: 'imf-types',
          title: 'Intermolecular Forces',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Forces between molecules',
              paragraphs: [
                'Intermolecular forces (IMFs) are attractions BETWEEN molecules — much weaker than the bonds within a molecule, but they decide whether a substance is a solid, liquid, or gas.',
                'From weakest to strongest: London dispersion forces (present in all molecules), dipole–dipole forces (between polar molecules), hydrogen bonding (when H is bonded to N, O, or F), and ion–dipole forces (between ions and polar molecules).',
              ],
            },
            {
              heading: 'What affects dispersion forces',
              paragraphs: [
                'London dispersion forces come from temporary, random shifts of electrons. They are stronger in larger molecules with more electrons, which are more easily polarized.',
              ],
            },
          ],
        },
        {
          id: 'imf-properties',
          title: 'IMFs & Physical Properties',
          readingTime: '4 min read',
          sections: [
            {
              heading: 'Stronger forces, different properties',
              paragraphs: [
                'Stronger IMFs mean it takes more energy to pull molecules apart, so the substance has a higher boiling and melting point, higher viscosity (resistance to flow), and higher surface tension.',
                'Water’s hydrogen bonding is why it has a surprisingly high boiling point and strong surface tension for such a small molecule.',
              ],
            },
          ],
        },
        {
          id: 'solutions',
          title: 'Solutions & Solubility',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Like dissolves like',
              paragraphs: [
                'A solution is a homogeneous mixture of a solute dissolved in a solvent. The rule “like dissolves like” means polar solvents dissolve polar (and ionic) solutes, while nonpolar solvents dissolve nonpolar solutes.',
                'That is why water (polar) dissolves salt and sugar but not oil (nonpolar).',
              ],
            },
            {
              heading: 'Concentration',
              paragraphs: [
                'Molarity (M) measures concentration as moles of solute per liter of solution (M = mol / L). Diluting a solution adds solvent, lowering the concentration while keeping the moles of solute the same.',
              ],
            },
          ],
        },
        {
          id: 'gases',
          title: 'Gases & the Ideal Gas Law',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Kinetic molecular theory',
              paragraphs: [
                'Kinetic molecular theory models a gas as many tiny particles in constant, random motion, with negligible volume and no attractions, whose average kinetic energy depends on temperature.',
              ],
            },
            {
              heading: 'The ideal gas law',
              paragraphs: [
                'The ideal gas law, PV = nRT, links pressure (P), volume (V), moles (n), and temperature (T) through the gas constant R. At constant temperature, raising pressure lowers volume; heating a gas raises its pressure or volume.',
                'Real gases deviate from ideal behavior at high pressure and low temperature, where particle volume and attractions matter.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'reveal', icon: '🪜', title: 'IMFs from weakest to strongest', intro: 'Tap to reveal the ranking:', points: [
          'London dispersion — in all molecules (weakest).',
          'Dipole–dipole — between polar molecules.',
          'Hydrogen bonding — H bonded to N, O, or F.',
          'Ion–dipole — ion + polar molecule (strongest here).',
        ] },
        { type: 'match', icon: '🎯', title: 'Drag & drop: forces', prompt: 'Match each force to its description.', pairs: [
          { term: 'London dispersion', match: 'Temporary dipoles; in all molecules' },
          { term: 'Dipole–dipole', match: 'Between polar molecules' },
          { term: 'Hydrogen bonding', match: 'H bonded to N, O, or F' },
          { term: 'Ion–dipole', match: 'Ion attracts a polar molecule' },
        ] },
        { type: 'flashcard', icon: '🌡️', title: 'Quick check', front: 'How do stronger IMFs affect boiling point?', back: 'Stronger IMFs take more energy to overcome, so the substance has a higher boiling point (and higher viscosity and surface tension).' },
        { type: 'flashcard', icon: '💧', title: 'Quick check', front: 'What does “like dissolves like” mean?', back: 'Polar solvents dissolve polar/ionic solutes; nonpolar solvents dissolve nonpolar solutes. That’s why water dissolves salt but not oil.' },
        { type: 'text', icon: '🧪', title: 'Molarity', body: 'Molarity (M) = moles of solute ÷ liters of solution. Diluting adds solvent and lowers the concentration.' },
        { type: 'match', icon: '🧩', title: 'Drag & drop: gas laws', prompt: 'Match each symbol in PV = nRT to what it means.', pairs: [
          { term: 'P', match: 'Pressure' },
          { term: 'V', match: 'Volume' },
          { term: 'n', match: 'Moles of gas' },
          { term: 'T', match: 'Temperature' },
        ] },
        { type: 'reveal', icon: '💨', title: 'Kinetic molecular theory', intro: 'Tap to reveal the assumptions for an ideal gas:', points: [
          'Particles are in constant, random motion.',
          'Their own volume is negligible.',
          'There are no attractions between them.',
          'Average kinetic energy depends on temperature.',
        ] },
        { type: 'flashcard', icon: '📉', title: 'Quick check', front: 'When do real gases behave least ideally?', back: 'At high pressure and low temperature, where particle volume and intermolecular attractions become significant.' },
        { type: 'text', icon: '🫧', title: 'Why water beads up', body: 'Hydrogen bonding pulls water molecules tightly together, giving water high surface tension — so it forms droplets.' },
        { type: 'text', icon: '🎉', title: 'Unit 3 wrap-up', body: 'Intermolecular forces explain physical properties, dissolving, and (along with kinetic theory) the behavior of gases.' },
      ],
      quizzes: [
        {
          id: 'imf-quiz',
          title: 'Intermolecular Forces & Properties',
          questions: [
            { question: 'Which intermolecular force is present in ALL molecules?', options: ['Hydrogen bonding', 'Dipole–dipole', 'London dispersion', 'Ion–dipole'], answer: 2, explanation: 'London dispersion forces occur in every molecule (and are the only IMF in nonpolar ones).' },
            { question: 'Hydrogen bonding occurs when H is bonded to:', options: ['Carbon', 'N, O, or F', 'Any metal', 'Chlorine only'], answer: 1, explanation: 'Hydrogen bonding requires H bonded to the very electronegative N, O, or F.' },
            { question: 'Stronger intermolecular forces lead to a:', options: ['Lower boiling point', 'Higher boiling point', 'Lower mass', 'Lighter color'], answer: 1, explanation: 'More energy is needed to separate the molecules, raising the boiling point.' },
            { question: 'London dispersion forces are stronger in molecules that are:', options: ['Smaller', 'Larger with more electrons', 'Always polar', 'Ionic'], answer: 1, explanation: 'Larger electron clouds are more polarizable, strengthening dispersion forces.' },
            { question: 'Which is the strongest of these intermolecular forces?', options: ['London dispersion', 'Dipole–dipole', 'Hydrogen bonding', 'Ion–dipole'], answer: 3, explanation: 'Ion–dipole forces, between a full ion and a polar molecule, are the strongest listed.' },
          ],
        },
        {
          id: 'solutions-gases',
          title: 'Solutions & Gases',
          questions: [
            { question: 'The rule for solubility is:', options: ['Opposites dissolve', 'Like dissolves like', 'Only acids dissolve', 'Nothing dissolves in water'], answer: 1, explanation: 'Polar dissolves polar/ionic; nonpolar dissolves nonpolar.' },
            { question: 'Molarity is defined as:', options: ['Grams per liter', 'Moles of solute per liter of solution', 'Liters per mole', 'Moles per gram'], answer: 1, explanation: 'Molarity (M) = moles of solute ÷ liters of solution.' },
            { question: 'In PV = nRT, the symbol n represents:', options: ['Pressure', 'Number of moles', 'Temperature', 'Volume'], answer: 1, explanation: 'n is the number of moles of gas.' },
            { question: 'At constant temperature, increasing the pressure of a gas:', options: ['Increases its volume', 'Decreases its volume', 'Has no effect', 'Changes its identity'], answer: 1, explanation: 'Pressure and volume are inversely related (Boyle’s law) at constant temperature.' },
            { question: 'Real gases deviate most from ideal behavior at:', options: ['High temperature, low pressure', 'Low temperature, high pressure', 'Room temperature', 'Standard pressure'], answer: 1, explanation: 'At low temperature and high pressure, particle volume and attractions matter.' },
          ],
        },
      ],
      videos: [
        { id: 'imf-vid', title: 'Intermolecular Forces', description: 'Dispersion, dipole–dipole, and hydrogen bonding compared.', type: 'search', src: 'intermolecular forces chemistry tutorial' },
        { id: 'solubility-vid', title: 'Solutions & Solubility', description: '“Like dissolves like” and molarity.', type: 'search', src: 'solutions solubility like dissolves like molarity' },
        { id: 'gas-laws-vid', title: 'The Ideal Gas Law', description: 'PV = nRT and kinetic molecular theory.', type: 'search', src: 'ideal gas law PV nRT tutorial' },
      ],
    },
    {
      id: 'stoichiometry',
      number: 4,
      title: 'Stoichiometry & Chemical Reactions',
      summary:
        'Using the mole, balanced equations, and molar mass to relate the amounts of reactants and products.',
      article: {
        readingTime: '7 min read',
        sections: [
          {
            heading: 'The mole',
            paragraphs: [
              'The mole is chemistry’s counting unit. One mole contains 6.022 × 10²³ particles (Avogadro’s number). It lets chemists connect the number of particles to a measurable mass.',
              'Molar mass (g/mol) is the mass of one mole of a substance, found by adding the atomic masses of all atoms in its formula. For water (H₂O): 2(1.01) + 16.00 ≈ 18.02 g/mol.',
            ],
          },
          {
            heading: 'Balanced equations and mole ratios',
            paragraphs: [
              'A balanced chemical equation has equal numbers of each type of atom on both sides, satisfying the conservation of mass. The coefficients give the mole ratios between substances.',
              'For 2 H₂ + O₂ → 2 H₂O, the ratio of H₂ to H₂O is 2:2 (or 1:1), and O₂ to H₂O is 1:2. These ratios are the bridge in every stoichiometry calculation.',
            ],
          },
          {
            heading: 'The stoichiometry roadmap',
            paragraphs: [
              'To find how much product forms from a given mass of reactant: convert grams to moles (÷ molar mass), use the mole ratio from the balanced equation, then convert moles back to grams (× molar mass).',
              'The limiting reactant is the one that runs out first and determines the maximum amount of product. The excess reactant is left over. Comparing the actual yield to the theoretical yield gives the percent yield.',
            ],
          },
        ],
      },
      slides: [
        { title: 'The mole', body: '1 mole = 6.022 × 10²³ particles. It links a count of particles to a mass you can weigh.' },
        { title: 'Molar mass', body: 'Add the atomic masses in a formula to get grams per mole. Water ≈ 18.02 g/mol.' },
        { title: 'Mole ratios', body: 'Coefficients in a balanced equation give the ratios that connect reactants and products.' },
        { title: 'Limiting reactant', body: 'The reactant that runs out first caps the product. Actual ÷ theoretical yield = percent yield.' },
      ],
      quiz: [
        {
          question: 'How many particles are in one mole of a substance?',
          options: ['3.14 × 10²³', '6.022 × 10²³', '1.602 × 10⁻¹⁹', '9.81 × 10²³'],
          answer: 1,
          explanation: 'Avogadro’s number is 6.022 × 10²³ particles per mole.',
        },
        {
          question: 'A balanced chemical equation must obey the law of:',
          options: ['Definite proportions', 'Conservation of mass', 'Ideal gases', 'Thermodynamics'],
          answer: 1,
          explanation: 'Balancing ensures the same number of each atom on both sides — mass is conserved.',
        },
        {
          question: 'The molar mass of water (H₂O) is approximately:',
          options: ['10 g/mol', '16 g/mol', '18 g/mol', '32 g/mol'],
          answer: 2,
          explanation: '2(1.01) + 16.00 ≈ 18.02 g/mol.',
        },
        {
          question: 'In 2 H₂ + O₂ → 2 H₂O, the mole ratio of O₂ to H₂O is:',
          options: ['1:1', '2:1', '1:2', '2:2'],
          answer: 2,
          explanation: 'One O₂ produces two H₂O, so the ratio is 1:2.',
        },
        {
          question: 'The reactant that runs out first and limits product formation is the:',
          options: ['Excess reactant', 'Catalyst', 'Limiting reactant', 'Product'],
          answer: 2,
          explanation: 'The limiting reactant determines the maximum (theoretical) amount of product.',
        },
      ],
    },
    {
      id: 'thermochemistry',
      number: 6,
      title: 'Thermodynamics',
      summary:
        'Energy in chemical reactions — heat, enthalpy, exothermic vs endothermic processes, and calorimetry.',
      article: {
        readingTime: '6 min read',
        sections: [
          {
            heading: 'Energy, heat, and the system',
            paragraphs: [
              'Thermochemistry studies the energy changes that accompany chemical reactions. We divide the universe into the system (the reaction we care about) and the surroundings (everything else).',
              'Heat (q) is energy transferred because of a temperature difference. Energy is measured in joules (J) or calories. The first law of thermodynamics states that energy is conserved — it cannot be created or destroyed, only transferred.',
            ],
          },
          {
            heading: 'Exothermic vs endothermic',
            paragraphs: [
              'In an exothermic reaction, the system releases heat to the surroundings, so the surroundings warm up and the enthalpy change (ΔH) is negative. Combustion is a classic example.',
              'In an endothermic reaction, the system absorbs heat from the surroundings, so the surroundings cool down and ΔH is positive. Melting ice and many instant cold packs are endothermic.',
            ],
          },
          {
            heading: 'Calorimetry',
            paragraphs: [
              'Calorimetry measures heat flow using the equation q = mcΔT, where m is mass, c is specific heat capacity, and ΔT is the change in temperature.',
              'Water has a high specific heat (4.18 J/g·°C), meaning it takes a lot of energy to change its temperature. This is why water is used as the medium in many calorimeters and why it moderates climate.',
            ],
          },
        ],
      },
      slides: [
        { title: 'System & surroundings', body: 'Thermochemistry tracks energy moving between the reaction (system) and everything else (surroundings).' },
        { title: 'Exothermic', body: 'Heat is released to the surroundings; ΔH is negative. Example: combustion.' },
        { title: 'Endothermic', body: 'Heat is absorbed from the surroundings; ΔH is positive. Example: melting ice.' },
        { title: 'q = mcΔT', body: 'Calorimetry calculates heat from mass, specific heat, and temperature change.' },
      ],
      quiz: [
        {
          question: 'In an exothermic reaction, the enthalpy change (ΔH) is:',
          options: ['Positive', 'Negative', 'Zero', 'Undefined'],
          answer: 1,
          explanation: 'Exothermic reactions release heat, so ΔH is negative.',
        },
        {
          question: 'The equation q = mcΔT is used to calculate:',
          options: ['Pressure', 'Heat transferred', 'Concentration', 'Reaction rate'],
          answer: 1,
          explanation: 'q = mcΔT gives the heat absorbed or released using mass, specific heat, and temperature change.',
        },
        {
          question: 'Which process is endothermic?',
          options: ['Combustion of methane', 'Melting ice', 'Freezing water', 'A hand warmer activating'],
          answer: 1,
          explanation: 'Melting absorbs heat from the surroundings, making it endothermic.',
        },
        {
          question: 'The first law of thermodynamics states that energy is:',
          options: ['Always increasing', 'Conserved', 'Destroyed in reactions', 'Created by catalysts'],
          answer: 1,
          explanation: 'Energy cannot be created or destroyed, only transferred or converted.',
        },
        {
          question: 'Water’s high specific heat capacity means it:',
          options: [
            'Heats up very quickly',
            'Requires a lot of energy to change temperature',
            'Cannot absorb heat',
            'Boils at a low temperature',
          ],
          answer: 1,
          explanation: 'A high specific heat (4.18 J/g·°C) means large energy input is needed to change its temperature.',
        },
      ],
    },
  ],
  videos: [
    {
      id: 'atomic-structure-intro',
      title: 'Atomic Structure Basics',
      description: 'Protons, neutrons, electrons, and isotopes — a companion to the Atomic Structure unit.',
      type: 'search',
      src: 'atomic structure protons neutrons electrons isotopes',
    },
    {
      id: 'stoichiometry-intro',
      title: 'Introduction to Stoichiometry',
      description: 'How to use the mole and balanced equations to relate reactant and product amounts.',
      type: 'search',
      src: 'introduction to stoichiometry the mole',
    },
  ],
}
