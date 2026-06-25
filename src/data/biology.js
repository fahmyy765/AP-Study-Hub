// AP Biology sample content. Replace or expand these units with your own
// material — every page on the site reads from this file.

export const biology = {
  key: 'biology',
  units: [
    {
      id: 'chemistry-of-life',
      number: 1,
      title: 'Chemistry of Life',
      bigIdea: 'The chemical properties of water and carbon make life possible.',
      summary:
        'Why water is essential to life, the elements and bonds that build living things, and the four macromolecules that make up all organisms.',
      articles: [
        {
          id: 'water',
          title: 'Water: The Molecule of Life',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'Water is polar',
              paragraphs: [
                'A water molecule (H2O) is one oxygen atom bonded to two hydrogen atoms. Oxygen attracts the shared electrons more strongly than hydrogen does (it is more electronegative), so the oxygen end carries a slight negative charge and the hydrogen ends carry a slight positive charge. A molecule with this kind of uneven charge is called polar.',
                'Because opposite charges attract, the positive hydrogen of one water molecule is drawn to the negative oxygen of a neighbor. This attraction is a hydrogen bond. Each one is weak, but a drop of water contains an enormous number of them — and together they give water its life-supporting properties.',
              ],
            },
            {
              heading: 'Cohesion and adhesion',
              paragraphs: [
                'Cohesion is the tendency of water molecules to stick to one another through hydrogen bonding. It produces surface tension (why some insects can walk on water) and helps water move upward through a plant in continuous columns.',
                'Adhesion is water sticking to other surfaces. Together, cohesion and adhesion let water climb the narrow tubes of a plant against gravity — capillary action.',
              ],
            },
            {
              heading: 'High specific heat and ice',
              paragraphs: [
                'Breaking hydrogen bonds takes a lot of energy, so water resists temperature change — it has a high specific heat. This stabilizes the temperature of oceans, lakes, and living cells.',
                'When water freezes, hydrogen bonds lock the molecules into an open lattice that is less dense than liquid water. That is why ice floats, insulating the water below so life can survive under frozen surfaces.',
              ],
            },
            {
              heading: 'The universal solvent',
              paragraphs: [
                'Water’s polarity makes it an excellent solvent for other polar or charged (hydrophilic) substances, which dissolve as water molecules surround them. Nonpolar (hydrophobic) substances such as oils do not dissolve in water.',
                'Because so many of life’s reactions happen in watery solutions, water’s ability to dissolve nutrients, ions, and gases is essential to every cell.',
              ],
            },
          ],
        },
        {
          id: 'carbon-bonds',
          title: 'Carbon, Bonds & Functional Groups',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'The elements of life (CHNOPS)',
              paragraphs: [
                'Just six elements make up about 97% of the mass of living things: carbon (C), hydrogen (H), nitrogen (N), oxygen (O), phosphorus (P), and sulfur (S) — remembered by the acronym CHNOPS.',
                'Atoms join by forming bonds. Covalent bonds share electrons (strong, hold molecules together), ionic bonds transfer electrons to form charged ions, and hydrogen bonds are weak attractions between polar molecules.',
              ],
            },
            {
              heading: 'Why carbon is special',
              paragraphs: [
                'Carbon has four valence electrons, so it can form four covalent bonds. This lets carbon build long chains, branches, and rings, creating a huge variety of stable molecules — the backbone of all organic compounds.',
                'Functional groups are clusters of atoms attached to a carbon skeleton that give a molecule specific properties. Examples include hydroxyl (–OH), carboxyl (–COOH), amino (–NH2), and phosphate (–PO4) groups.',
              ],
            },
            {
              heading: 'Building and breaking polymers',
              paragraphs: [
                'Large macromolecules (polymers) are built from smaller repeating subunits (monomers). Cells link monomers by dehydration synthesis, which removes a molecule of water for each bond formed.',
                'The reverse reaction, hydrolysis, breaks polymers apart by adding water. Digestion is essentially hydrolysis — splitting large molecules into absorbable monomers.',
              ],
            },
          ],
        },
        {
          id: 'carbs-lipids',
          title: 'Carbohydrates & Lipids',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Carbohydrates',
              paragraphs: [
                'Carbohydrates are made of carbon, hydrogen, and oxygen, usually in about a 1:2:1 ratio. Their monomers are monosaccharides (simple sugars) such as glucose, the cell’s main quick energy source.',
                'Two monosaccharides join into a disaccharide (like sucrose); many join into polysaccharides. Starch and glycogen store energy, while cellulose provides structure in plant cell walls.',
              ],
            },
            {
              heading: 'Lipids',
              paragraphs: [
                'Lipids include fats, oils, phospholipids, and steroids. They are mostly nonpolar and hydrophobic (they don’t mix with water), and they store energy densely.',
                'A fat is glycerol plus three fatty acids. Saturated fats have no double bonds between carbons and are solid at room temperature; unsaturated fats have double bonds (kinks) and are liquid. Phospholipids, with a hydrophilic head and hydrophobic tails, form cell membranes.',
              ],
            },
          ],
        },
        {
          id: 'proteins-nucleic-acids',
          title: 'Proteins & Nucleic Acids',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'Proteins',
              paragraphs: [
                'Proteins are polymers of amino acids linked by peptide bonds. There are 20 different amino acids, and their sequence determines how a protein folds.',
                'A protein’s three-dimensional shape determines its function. Proteins act as enzymes (speeding reactions), provide structure, transport molecules, and more. High heat or extreme pH can denature a protein — unfolding it and destroying its function.',
              ],
            },
            {
              heading: 'Nucleic acids',
              paragraphs: [
                'Nucleic acids store and transmit genetic information. Their monomers are nucleotides, each made of a sugar, a phosphate group, and a nitrogenous base.',
                'DNA is double-stranded and uses the bases A, T, C, and G, pairing A–T and C–G. RNA is single-stranded, uses uracil (U) in place of thymine, and helps build proteins. Together they direct the activities of the cell.',
              ],
            },
          ],
        },
      ],
      slides: [
        {
          type: 'text',
          icon: '💧',
          title: 'Water is polar',
          body: 'Oxygen pulls the shared electrons toward itself, giving water a slightly negative end (O) and slightly positive ends (H). That polarity is the key to everything water does.',
        },
        {
          type: 'flashcard',
          icon: '🧊',
          title: 'Quick check',
          front: 'Why does ice float on water?',
          back: 'When water freezes, hydrogen bonds lock the molecules into an open lattice that is less dense than liquid water — so ice floats and insulates the water below.',
        },
        {
          type: 'reveal',
          icon: '✨',
          title: 'Water’s superpowers',
          intro: 'Hydrogen bonding gives water four life-supporting properties. Tap to reveal each one:',
          points: [
            'Cohesion — water sticks to itself, creating surface tension.',
            'Adhesion — water sticks to other surfaces (capillary action).',
            'High specific heat — it resists changes in temperature.',
            'Universal solvent — it dissolves polar and charged substances.',
          ],
        },
        {
          type: 'text',
          icon: '🧪',
          title: 'CHNOPS',
          body: 'Six elements make up about 97% of living matter: Carbon, Hydrogen, Nitrogen, Oxygen, Phosphorus, and Sulfur.',
        },
        {
          type: 'text',
          icon: '⛓️',
          title: 'Carbon is the backbone',
          body: 'Carbon’s four bonds let it form chains, branches, and rings — the framework of every organic molecule.',
        },
        {
          type: 'flashcard',
          icon: '🔁',
          title: 'Quick check',
          front: 'Dehydration synthesis vs. hydrolysis?',
          back: 'Dehydration synthesis links monomers together and removes a water molecule. Hydrolysis breaks polymers apart by adding water.',
        },
        {
          type: 'match',
          icon: '🎯',
          title: 'Drag & drop: monomers',
          prompt: 'Drag each macromolecule onto its building block (monomer).',
          pairs: [
            { term: 'Carbohydrate', match: 'Monosaccharide' },
            { term: 'Protein', match: 'Amino acid' },
            { term: 'Lipid', match: 'Fatty acid + glycerol' },
            { term: 'Nucleic acid', match: 'Nucleotide' },
          ],
        },
        {
          type: 'match',
          icon: '🧩',
          title: 'Drag & drop: jobs',
          prompt: 'Match each macromolecule to its main job.',
          pairs: [
            { term: 'Carbohydrate', match: 'Quick energy' },
            { term: 'Lipid', match: 'Energy storage & membranes' },
            { term: 'Protein', match: 'Enzymes & structure' },
            { term: 'Nucleic acid', match: 'Stores genetic information' },
          ],
        },
        {
          type: 'reveal',
          icon: '🧬',
          title: 'DNA base pairing',
          intro: 'In DNA, the bases pair in a fixed way. Tap to reveal:',
          points: ['A always pairs with T.', 'C always pairs with G.', 'In RNA, uracil (U) replaces thymine (T).'],
        },
        {
          type: 'text',
          icon: '🎉',
          title: 'You’ve got Unit 1!',
          body: 'Water’s polarity, carbon’s versatility, and the four macromolecules are the chemical foundation for everything else in biology.',
        },
      ],
      quizzes: [
        {
          id: 'water-chemistry',
          title: 'Water & the Chemistry of Life',
          questions: [
            {
              question: 'Why is a water molecule polar?',
              options: [
                'It has an overall positive charge',
                'Oxygen attracts the shared electrons more strongly than hydrogen',
                'It contains an ionic bond',
                'Hydrogen has more protons than oxygen',
              ],
              answer: 1,
              explanation: 'Oxygen is more electronegative, so electrons spend more time near it — giving the molecule partial charges.',
            },
            {
              question: 'Which property of water allows ice to float?',
              options: [
                'Ice is denser than liquid water',
                'Ice has no hydrogen bonds',
                'Frozen water forms a less-dense open lattice',
                'Ice is nonpolar',
              ],
              answer: 2,
              explanation: 'Hydrogen bonds lock water into an open structure when frozen, making ice less dense than liquid water.',
            },
            {
              question: 'Water’s high specific heat means it:',
              options: [
                'Heats up and cools down very quickly',
                'Resists changes in temperature',
                'Cannot dissolve salts',
                'Has no hydrogen bonds',
              ],
              answer: 1,
              explanation: 'Breaking the many hydrogen bonds takes a lot of energy, so water’s temperature changes slowly.',
            },
            {
              question: 'The six most abundant elements in living things are summarized as:',
              options: ['DNA', 'ATP', 'CHNOPS', 'NADPH'],
              answer: 2,
              explanation: 'CHNOPS = carbon, hydrogen, nitrogen, oxygen, phosphorus, sulfur.',
            },
            {
              question: 'Cohesion in water is best described as:',
              options: [
                'Water sticking to other surfaces',
                'Water molecules sticking to one another',
                'Water dissolving salts',
                'Water freezing',
              ],
              answer: 1,
              explanation: 'Cohesion is water sticking to itself (via hydrogen bonds); adhesion is sticking to other surfaces.',
            },
            {
              question: 'A substance that dissolves easily in water is described as:',
              options: ['Hydrophobic', 'Hydrophilic', 'Nonpolar', 'Saturated'],
              answer: 1,
              explanation: 'Hydrophilic (“water-loving”) substances are polar or charged and dissolve readily in water.',
            },
          ],
        },
        {
          id: 'macromolecules',
          title: 'The Four Macromolecules',
          questions: [
            {
              question: 'The monomers of proteins are:',
              options: ['Monosaccharides', 'Nucleotides', 'Amino acids', 'Fatty acids'],
              answer: 2,
              explanation: 'Proteins are polymers of amino acids joined by peptide bonds.',
            },
            {
              question: 'Cells link monomers into polymers by:',
              options: ['Hydrolysis', 'Dehydration synthesis', 'Denaturation', 'Diffusion'],
              answer: 1,
              explanation: 'Dehydration synthesis forms a bond while removing a molecule of water; hydrolysis does the reverse.',
            },
            {
              question: 'Which macromolecule stores genetic information?',
              options: ['Carbohydrate', 'Lipid', 'Protein', 'Nucleic acid'],
              answer: 3,
              explanation: 'Nucleic acids (DNA and RNA), built from nucleotides, store and transmit genetic information.',
            },
            {
              question: 'A fat (triglyceride) is made of glycerol plus:',
              options: ['Three fatty acids', 'Two amino acids', 'A phosphate group', 'Four nucleotides'],
              answer: 0,
              explanation: 'A triglyceride is a glycerol backbone bonded to three fatty acid chains.',
            },
            {
              question: 'In DNA, adenine (A) pairs with:',
              options: ['Guanine', 'Cytosine', 'Thymine', 'Uracil'],
              answer: 2,
              explanation: 'A pairs with T (and C pairs with G) in DNA. Uracil replaces thymine in RNA.',
            },
            {
              question: 'What happens when a protein is denatured?',
              options: [
                'It gains a new function',
                'It loses its shape and function',
                'It becomes a nucleic acid',
                'It links into a polysaccharide',
              ],
              answer: 1,
              explanation: 'Heat or extreme pH unfolds a protein; since shape determines function, it stops working.',
            },
          ],
        },
      ],
      videos: [
        { id: 'water-properties', title: 'Properties of Water', description: 'How polarity and hydrogen bonds give water its special properties.', type: 'search', src: 'Amoeba Sisters properties of water' },
        { id: 'biomolecules', title: 'Biological Macromolecules', description: 'Carbohydrates, lipids, proteins, and nucleic acids explained.', type: 'search', src: 'Amoeba Sisters biomolecules' },
        { id: 'carbon-chemistry', title: 'Carbon & the Chemistry of Life', description: 'Why carbon is the versatile backbone of life’s molecules.', type: 'search', src: 'Crash Course Biology carbon and molecules of life' },
      ],
      visuals: [
        { id: 'water', component: 'WaterProperties', title: 'Properties of Water', caption: 'Two water molecules joined by a hydrogen bond — click each part to explore.' },
      ],
    },
    {
      id: 'cell-structure',
      number: 2,
      visuals: [
        { id: 'cell', component: 'CellDiagram', title: 'Animal Cell', caption: 'Click a part of the cell to learn what it does.' },
      ],
      title: 'Cell Structure & Function',
      bigIdea: 'Cells are the basic unit of life, and their structures carry out the processes that keep organisms alive.',
      summary:
        'Prokaryotic vs eukaryotic cells, the organelles and what they do, how the cell membrane controls transport, and why cells stay small.',
      articles: [
        {
          id: 'cells-units-of-life',
          title: 'Cells: The Units of Life',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'The cell theory',
              paragraphs: [
                'The cell theory has three parts: all living things are made of one or more cells, the cell is the basic unit of structure and function, and all cells come from pre-existing cells.',
                'Each cell is a tiny factory that carries out the chemistry of life inside a controlled space separated from its surroundings by a membrane.',
              ],
            },
            {
              heading: 'Prokaryotic vs eukaryotic',
              paragraphs: [
                'Prokaryotic cells (bacteria and archaea) are small and simple: their DNA floats freely in the cytoplasm and they have no membrane-bound organelles.',
                'Eukaryotic cells (plants, animals, fungi, protists) are larger and keep their DNA inside a membrane-bound nucleus, with many specialized organelles that divide the labor inside the cell.',
              ],
            },
          ],
        },
        {
          id: 'organelles',
          title: 'Organelles & Their Jobs',
          readingTime: '7 min read',
          sections: [
            {
              heading: 'Information and protein production',
              paragraphs: [
                'The nucleus stores DNA and directs the cell by controlling which proteins are made. The nucleolus inside it builds ribosomes.',
                'Ribosomes read mRNA and assemble proteins. The rough endoplasmic reticulum is studded with ribosomes and processes proteins; the smooth ER makes lipids and detoxifies chemicals.',
                'The Golgi apparatus modifies, sorts, and packages proteins into vesicles for delivery inside or outside the cell.',
              ],
            },
            {
              heading: 'Energy and recycling',
              paragraphs: [
                'Mitochondria carry out cellular respiration to produce most of the cell’s ATP. Chloroplasts (in plants and algae) capture light energy in photosynthesis.',
                'Lysosomes contain digestive enzymes that break down waste and worn-out parts. Vacuoles store materials; plant cells have one large central vacuole that maintains turgor pressure.',
              ],
            },
            {
              heading: 'Support and plant-only structures',
              paragraphs: [
                'The cytoskeleton is a network of protein fibers that gives the cell shape, anchors organelles, and enables movement.',
                'Plant cells also have a rigid cell wall (made of cellulose) outside the membrane for support. Animal cells have no cell wall and no chloroplasts.',
              ],
            },
          ],
        },
        {
          id: 'membrane-transport',
          title: 'The Cell Membrane & Transport',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'The fluid mosaic membrane',
              paragraphs: [
                'The cell membrane is a phospholipid bilayer: each phospholipid has a hydrophilic (water-loving) head and two hydrophobic (water-fearing) tails, so they line up into a double layer.',
                'Proteins, cholesterol, and carbohydrates are embedded throughout, creating a “fluid mosaic.” The membrane is selectively permeable — it controls what enters and leaves.',
              ],
            },
            {
              heading: 'Passive transport',
              paragraphs: [
                'Passive transport needs no energy because substances move down their concentration gradient (high → low). Diffusion is the spreading of molecules; osmosis is the diffusion of water.',
                'Facilitated diffusion uses transport proteins to move larger or charged molecules (like glucose or ions) down their gradient, still without energy.',
              ],
            },
            {
              heading: 'Active transport and tonicity',
              paragraphs: [
                'Active transport uses ATP to pump substances against their gradient (low → high), as the sodium-potassium pump does. Large items move by endocytosis (in) and exocytosis (out).',
                'Tonicity describes how a solution affects a cell: in a hypotonic solution water enters and the cell swells; in a hypertonic solution water leaves and it shrinks; in an isotonic solution there is no net movement.',
              ],
            },
          ],
        },
        {
          id: 'surface-area-volume',
          title: 'Why Cells Stay Small',
          readingTime: '3 min read',
          sections: [
            {
              heading: 'Surface area to volume',
              paragraphs: [
                'Everything entering or leaving a cell must cross its membrane (the surface), while the whole inside (the volume) demands resources. As a cell grows, volume increases faster than surface area, so the surface-area-to-volume ratio drops.',
                'A low ratio means the membrane can’t keep up with the cell’s needs. That is why cells stay small, divide, or take on flat or folded shapes to keep enough surface area.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'text', icon: '🔬', title: 'Two kinds of cells', body: 'Prokaryotes (bacteria) have no nucleus or membrane-bound organelles; eukaryotes keep their DNA in a nucleus and have many organelles.' },
        { type: 'flashcard', icon: '🧠', title: 'Quick check', front: 'What does the nucleus do?', back: 'It stores the cell’s DNA and directs the cell by controlling which proteins are made.' },
        { type: 'match', icon: '🎯', title: 'Drag & drop: organelles', prompt: 'Match each organelle to its job.', pairs: [
          { term: 'Mitochondrion', match: 'Makes ATP (respiration)' },
          { term: 'Ribosome', match: 'Builds proteins' },
          { term: 'Golgi apparatus', match: 'Packages & ships proteins' },
          { term: 'Lysosome', match: 'Digests waste' },
        ] },
        { type: 'reveal', icon: '🧱', title: 'The fluid mosaic membrane', intro: 'Tap to reveal what makes up the membrane:', points: [
          'A phospholipid bilayer (hydrophilic heads out, hydrophobic tails in).',
          'Proteins embedded throughout for transport and signaling.',
          'It is selectively permeable — it chooses what crosses.',
        ] },
        { type: 'text', icon: '💧', title: 'Passive transport', body: 'Moves substances down their gradient (high → low) with no energy: diffusion, osmosis (water), and facilitated diffusion (via proteins).' },
        { type: 'flashcard', icon: '⚡', title: 'Quick check', front: 'How is active transport different from passive transport?', back: 'Active transport uses ATP to move substances against their gradient (low → high). Passive transport needs no energy and goes high → low.' },
        { type: 'match', icon: '🧩', title: 'Drag & drop: tonicity', prompt: 'Match each solution to what happens to the cell.', pairs: [
          { term: 'Hypotonic', match: 'Water enters; cell swells' },
          { term: 'Hypertonic', match: 'Water leaves; cell shrinks' },
          { term: 'Isotonic', match: 'No net water movement' },
        ] },
        { type: 'reveal', icon: '🌱', title: 'Plant vs animal cells', intro: 'Plant cells have three things animal cells lack. Tap to reveal:', points: [
          'A rigid cell wall for support.',
          'Chloroplasts for photosynthesis.',
          'One large central vacuole.',
        ] },
        { type: 'text', icon: '📏', title: 'Why cells stay small', body: 'As a cell grows, volume outpaces surface area, so the surface-area-to-volume ratio drops — limiting exchange across the membrane.' },
        { type: 'text', icon: '🎉', title: 'Unit 2 wrap-up', body: 'Cells are organized factories: organelles divide the work, and the membrane controls what comes and goes.' },
      ],
      quizzes: [
        {
          id: 'cells-organelles',
          title: 'Cells & Organelles',
          questions: [
            { question: 'Which structure is found in eukaryotic cells but NOT prokaryotic cells?', options: ['Ribosomes', 'Cell membrane', 'Membrane-bound nucleus', 'Cytoplasm'], answer: 2, explanation: 'Prokaryotes have ribosomes, a membrane, and cytoplasm, but their DNA is not enclosed in a nucleus.' },
            { question: 'Which organelle produces most of the cell’s ATP?', options: ['Golgi apparatus', 'Mitochondrion', 'Lysosome', 'Nucleus'], answer: 1, explanation: 'Mitochondria carry out cellular respiration, producing most of the cell’s ATP.' },
            { question: 'Which organelle modifies, sorts, and packages proteins?', options: ['Smooth ER', 'Golgi apparatus', 'Ribosome', 'Vacuole'], answer: 1, explanation: 'The Golgi apparatus packages proteins into vesicles for shipping.' },
            { question: 'Which structures are found in plant cells but NOT animal cells?', options: ['Mitochondria and ribosomes', 'Cell wall and chloroplasts', 'Nucleus and Golgi', 'Lysosomes and ER'], answer: 1, explanation: 'Plant cells have a cell wall and chloroplasts (and a large central vacuole); animal cells do not.' },
            { question: 'Ribosomes are responsible for:', options: ['Storing DNA', 'Building proteins', 'Digesting waste', 'Making lipids'], answer: 1, explanation: 'Ribosomes read mRNA and assemble amino acids into proteins.' },
            { question: 'Why do cells stay small?', options: ['To hold more DNA', 'To keep a high surface-area-to-volume ratio', 'To avoid making ATP', 'Because they cannot divide'], answer: 1, explanation: 'A high surface-area-to-volume ratio keeps exchange across the membrane fast enough to supply the cell.' },
          ],
        },
        {
          id: 'membrane-transport',
          title: 'Membrane & Transport',
          questions: [
            { question: 'The cell membrane is best described as a:', options: ['Solid protein wall', 'Single layer of sugars', 'Phospholipid bilayer (fluid mosaic)', 'Layer of DNA'], answer: 2, explanation: 'It is a phospholipid bilayer with embedded proteins — the fluid mosaic model.' },
            { question: 'Which process requires energy (ATP)?', options: ['Diffusion', 'Osmosis', 'Facilitated diffusion', 'Active transport'], answer: 3, explanation: 'Active transport pumps substances against their gradient and requires ATP.' },
            { question: 'Osmosis is the diffusion of:', options: ['Oxygen', 'Glucose', 'Water', 'Proteins'], answer: 2, explanation: 'Osmosis is the movement of water across a selectively permeable membrane.' },
            { question: 'A cell placed in a hypertonic solution will:', options: ['Swell', 'Shrink', 'Stay the same', 'Divide'], answer: 1, explanation: 'In a hypertonic solution, water leaves the cell, so it shrinks.' },
            { question: 'Passive transport always moves substances:', options: ['Against the gradient', 'Down the gradient (high → low)', 'Using ATP', 'Into the nucleus'], answer: 1, explanation: 'Passive transport moves substances down their concentration gradient and needs no energy.' },
          ],
        },
      ],
      videos: [
        { id: 'organelles-vid', title: 'Cell Organelles', description: 'A tour of the organelles and what each one does.', type: 'search', src: 'Amoeba Sisters cell organelles' },
        { id: 'transport-vid', title: 'Cell Transport', description: 'Diffusion, osmosis, and active transport across the membrane.', type: 'search', src: 'Amoeba Sisters cell transport' },
        { id: 'prok-euk-vid', title: 'Prokaryotic vs Eukaryotic', description: 'How the two cell types compare.', type: 'search', src: 'Amoeba Sisters prokaryotic vs eukaryotic cells' },
      ],
    },
    {
      id: 'cellular-energetics',
      number: 3,
      visuals: [
        { id: 'energy-flow', component: 'EnergyFlow', title: 'Photosynthesis ↔ Respiration', caption: 'Click each organelle or stage to see how energy flows and matter cycles.' },
      ],
      title: 'Cellular Energetics',
      bigIdea: 'Living things capture, store, and release energy through photosynthesis and cellular respiration.',
      summary:
        'How enzymes and ATP power the cell, how photosynthesis stores energy in glucose, and how cellular respiration releases it.',
      articles: [
        {
          id: 'atp-enzymes',
          title: 'Energy, ATP & Enzymes',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'ATP: the energy currency',
              paragraphs: [
                'Cells run on ATP (adenosine triphosphate). Energy is released when ATP loses a phosphate to become ADP, and stored again when ADP is recharged to ATP — like a rechargeable battery the cell uses constantly.',
                'Metabolism includes reactions that release energy (like respiration) and reactions that require energy (like photosynthesis or building large molecules).',
              ],
            },
            {
              heading: 'Enzymes speed reactions',
              paragraphs: [
                'Enzymes are protein catalysts that lower the activation energy a reaction needs, so it happens fast enough for life. Each enzyme has a specific active site that fits its substrate like a lock and key.',
                'Enzyme activity depends on temperature, pH, and concentration. Extreme heat or pH can denature an enzyme — changing its shape so it no longer works.',
              ],
            },
          ],
        },
        {
          id: 'photosynthesis',
          title: 'Photosynthesis',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'The big picture',
              paragraphs: [
                'Photosynthesis captures light energy and stores it in glucose. The overall equation is: 6 CO2 + 6 H2O + light → C6H12O6 + 6 O2. It takes place in the chloroplast.',
                'It runs in two stages: the light-dependent reactions and the Calvin cycle (light-independent reactions).',
              ],
            },
            {
              heading: 'Light reactions',
              paragraphs: [
                'In the thylakoid membranes, chlorophyll absorbs light. Water is split (releasing O2 as a by-product), and the captured energy is stored as ATP and NADPH.',
              ],
            },
            {
              heading: 'The Calvin cycle',
              paragraphs: [
                'In the stroma, the ATP and NADPH from the light reactions are used to fix CO2 into glucose. The Calvin cycle does not directly use light, but it depends on the products of the light reactions.',
              ],
            },
          ],
        },
        {
          id: 'cellular-respiration',
          title: 'Cellular Respiration',
          readingTime: '7 min read',
          sections: [
            {
              heading: 'The big picture',
              paragraphs: [
                'Cellular respiration releases the energy stored in glucose to make ATP: C6H12O6 + 6 O2 → 6 CO2 + 6 H2O + ATP. Aerobic respiration has three stages.',
              ],
            },
            {
              heading: 'Glycolysis and the Krebs cycle',
              paragraphs: [
                'Glycolysis happens in the cytoplasm and splits glucose into two pyruvate, with a net gain of 2 ATP and 2 NADH. It does not require oxygen.',
                'With oxygen present, pyruvate enters the mitochondrion and the Krebs cycle releases CO2 and loads electron carriers (NADH and FADH2).',
              ],
            },
            {
              heading: 'The electron transport chain',
              paragraphs: [
                'NADH and FADH2 drop electrons into the chain on the inner mitochondrial membrane, powering a proton gradient. ATP synthase uses that gradient to make most of the cell’s ATP, and oxygen is the final electron acceptor, forming water.',
              ],
            },
          ],
        },
        {
          id: 'fermentation',
          title: 'Fermentation & the Big Picture',
          readingTime: '4 min read',
          sections: [
            {
              heading: 'Without oxygen',
              paragraphs: [
                'When oxygen is absent, cells use fermentation to keep glycolysis going by regenerating NAD+. It produces only a little ATP. Lactic acid fermentation happens in muscle cells; alcoholic fermentation (producing ethanol and CO2) happens in yeast.',
              ],
            },
            {
              heading: 'How it all connects',
              paragraphs: [
                'Photosynthesis and respiration are partners. Photosynthesis makes glucose and O2; respiration uses them and makes CO2 and H2O; those feed back into photosynthesis. Energy flows in (from light) and out (as heat), while matter cycles.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'text', icon: '🔋', title: 'ATP is the energy currency', body: 'ATP releases energy when it loses a phosphate (→ ADP) and is recharged again. Cells spend and recharge it constantly.' },
        { type: 'flashcard', icon: '🧪', title: 'Quick check', front: 'What do enzymes do?', back: 'Enzymes are protein catalysts that lower the activation energy of a reaction, letting it happen fast enough for life.' },
        { type: 'flashcard', icon: '🌿', title: 'Quick check', front: 'What is the equation for photosynthesis?', back: '6 CO2 + 6 H2O + light → C6H12O6 + 6 O2. It stores light energy in glucose and releases oxygen.' },
        { type: 'reveal', icon: '☀️', title: 'Two stages of photosynthesis', intro: 'Tap to reveal:', points: [
          'Light reactions (thylakoid): capture light, split water, make ATP and NADPH, release O2.',
          'Calvin cycle (stroma): use ATP and NADPH to build glucose from CO2.',
        ] },
        { type: 'match', icon: '🎯', title: 'Drag & drop: where it happens', prompt: 'Match each stage to its location.', pairs: [
          { term: 'Glycolysis', match: 'Cytoplasm' },
          { term: 'Krebs cycle', match: 'Mitochondrial matrix' },
          { term: 'Electron transport chain', match: 'Inner mitochondrial membrane' },
          { term: 'Calvin cycle', match: 'Stroma of chloroplast' },
        ] },
        { type: 'text', icon: '🔥', title: 'Respiration', body: 'C6H12O6 + 6 O2 → 6 CO2 + 6 H2O + ATP. Glucose is broken down in three stages to release energy as ATP.' },
        { type: 'reveal', icon: '⚙️', title: 'Three stages of respiration', intro: 'Tap to reveal:', points: [
          'Glycolysis: glucose → 2 pyruvate (+2 ATP), no oxygen needed.',
          'Krebs cycle: releases CO2, loads NADH and FADH2.',
          'Electron transport chain: makes most of the ATP; O2 is the final electron acceptor.',
        ] },
        { type: 'flashcard', icon: '🍞', title: 'Quick check', front: 'What happens during fermentation?', back: 'Without oxygen, fermentation regenerates NAD+ so glycolysis can continue. It makes little ATP — lactic acid in muscles, or ethanol + CO2 in yeast.' },
        { type: 'match', icon: '🧩', title: 'Drag & drop: photosynthesis vs respiration', prompt: 'Match each process to its outputs.', pairs: [
          { term: 'Photosynthesis', match: 'Makes glucose + O2' },
          { term: 'Respiration', match: 'Makes CO2 + H2O + ATP' },
        ] },
        { type: 'text', icon: '🔄', title: 'The big cycle', body: 'Photosynthesis and respiration are complementary: the products of one are the reactants of the other. Energy flows; matter cycles.' },
      ],
      quizzes: [
        {
          id: 'photosynthesis-quiz',
          title: 'Photosynthesis & Energy',
          questions: [
            { question: 'Where do the light-dependent reactions occur?', options: ['Stroma', 'Thylakoid membranes', 'Cytoplasm', 'Mitochondrial matrix'], answer: 1, explanation: 'The light reactions happen in the thylakoid membranes, where chlorophyll absorbs light.' },
            { question: 'What gas is released as a by-product of photosynthesis?', options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'], answer: 2, explanation: 'Splitting water in the light reactions releases O2.' },
            { question: 'The Calvin cycle uses ATP and NADPH to build:', options: ['Water', 'Glucose', 'Oxygen', 'Chlorophyll'], answer: 1, explanation: 'The Calvin cycle fixes CO2 into glucose using ATP and NADPH.' },
            { question: 'Enzymes work by:', options: ['Raising activation energy', 'Lowering activation energy', 'Adding heat', 'Storing DNA'], answer: 1, explanation: 'Enzymes lower the activation energy so reactions proceed quickly.' },
            { question: 'Energy is released from ATP when it loses a:', options: ['Nitrogen base', 'Phosphate group', 'Sugar', 'Proton'], answer: 1, explanation: 'ATP → ADP + phosphate releases usable energy.' },
          ],
        },
        {
          id: 'respiration-quiz',
          title: 'Cellular Respiration',
          questions: [
            { question: 'Where does glycolysis take place?', options: ['Mitochondrial matrix', 'Cytoplasm', 'Inner membrane', 'Nucleus'], answer: 1, explanation: 'Glycolysis occurs in the cytoplasm and does not require oxygen.' },
            { question: 'What is the final electron acceptor in aerobic respiration?', options: ['Carbon dioxide', 'Water', 'Oxygen', 'Glucose'], answer: 2, explanation: 'Oxygen accepts electrons at the end of the chain and forms water.' },
            { question: 'Most ATP is produced during:', options: ['Glycolysis', 'The Krebs cycle', 'The electron transport chain', 'Fermentation'], answer: 2, explanation: 'The electron transport chain (oxidative phosphorylation) produces the bulk of ATP.' },
            { question: 'Glycolysis splits glucose into two molecules of:', options: ['Lactic acid', 'Pyruvate', 'Ethanol', 'Citrate'], answer: 1, explanation: 'One glucose becomes two pyruvate.' },
            { question: 'When oxygen is absent, many cells rely on:', options: ['The Krebs cycle', 'Fermentation', 'Photosynthesis', 'The Calvin cycle'], answer: 1, explanation: 'Fermentation regenerates NAD+ so glycolysis can continue, yielding little ATP.' },
          ],
        },
      ],
      videos: [
        { id: 'photosynthesis-vid', title: 'Photosynthesis', description: 'Light reactions and the Calvin cycle explained.', type: 'search', src: 'Amoeba Sisters photosynthesis' },
        { id: 'respiration-vid', title: 'Cellular Respiration', description: 'Glycolysis, the Krebs cycle, and the electron transport chain.', type: 'search', src: 'Amoeba Sisters cellular respiration' },
        { id: 'enzymes-vid', title: 'Enzymes', description: 'How enzymes lower activation energy.', type: 'search', src: 'Amoeba Sisters enzymes' },
      ],
    },
    {
      id: 'cell-communication-cycle',
      number: 4,
      visuals: [
        { id: 'cell-cycle', component: 'CellCycle', title: 'The Cell Cycle', caption: 'Click each phase of the cycle to see what happens.' },
      ],
      title: 'Cell Communication & Cell Cycle',
      bigIdea: 'Cells communicate with signals and grow and divide through a carefully controlled cycle.',
      summary:
        'How cells send and receive signals, how feedback keeps the body balanced, and how the cell cycle and mitosis produce new cells.',
      articles: [
        {
          id: 'cell-signaling',
          title: 'Cell Communication',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Why cells signal',
              paragraphs: [
                'Cells constantly send and receive chemical messages to coordinate their behavior. Signals can act over short distances (between neighboring cells) or long distances (hormones traveling through the blood).',
              ],
            },
            {
              heading: 'Three stages of signaling',
              paragraphs: [
                'Reception: a signal molecule (ligand) binds to a specific receptor protein, usually on the cell membrane.',
                'Transduction: the signal is relayed and often amplified through a series of molecules inside the cell (a signal transduction pathway).',
                'Response: the cell changes its activity — turning a gene on, activating an enzyme, or altering its behavior.',
              ],
            },
          ],
        },
        {
          id: 'feedback',
          title: 'Feedback Mechanisms',
          readingTime: '4 min read',
          sections: [
            {
              heading: 'Negative feedback',
              paragraphs: [
                'Negative feedback reverses a change to keep conditions stable — it is the main way the body maintains homeostasis. Examples: regulating blood glucose with insulin and glucagon, and controlling body temperature.',
              ],
            },
            {
              heading: 'Positive feedback',
              paragraphs: [
                'Positive feedback amplifies a change, pushing it further until a specific event completes. Examples: contractions during childbirth and blood clotting.',
              ],
            },
          ],
        },
        {
          id: 'the-cell-cycle',
          title: 'The Cell Cycle & Mitosis',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'Interphase',
              paragraphs: [
                'Most of a cell’s life is spent in interphase, which has three parts: G1 (growth), S (DNA synthesis — the DNA is copied), and G2 (more growth and preparation to divide).',
              ],
            },
            {
              heading: 'Mitosis (PMAT)',
              paragraphs: [
                'Mitosis divides the nucleus into two identical nuclei in four phases: prophase (chromosomes condense), metaphase (chromosomes line up in the middle), anaphase (sister chromatids are pulled apart), and telophase (two new nuclei form).',
                'Cytokinesis then splits the cytoplasm, producing two genetically identical daughter cells.',
              ],
            },
          ],
        },
        {
          id: 'checkpoints-cancer',
          title: 'Checkpoints & Cancer',
          readingTime: '4 min read',
          sections: [
            {
              heading: 'Control of the cycle',
              paragraphs: [
                'The cell cycle is controlled by checkpoints (mainly at G1, G2, and during mitosis). They verify that conditions are right and that DNA is undamaged before the cell continues.',
              ],
            },
            {
              heading: 'When control fails',
              paragraphs: [
                'If the genes that regulate the cycle are mutated, checkpoints can fail and cells divide uncontrollably, forming a tumor. This uncontrolled division is the basis of cancer.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'reveal', icon: '📡', title: 'Three stages of signaling', intro: 'Tap to reveal how a cell receives a message:', points: [
          'Reception — a signal molecule binds a receptor protein.',
          'Transduction — the signal is relayed (and amplified) inside the cell.',
          'Response — the cell changes its activity.',
        ] },
        { type: 'flashcard', icon: '🔁', title: 'Quick check', front: 'Negative vs positive feedback?', back: 'Negative feedback reverses a change to keep things stable (homeostasis). Positive feedback amplifies a change until an event completes (like childbirth).' },
        { type: 'match', icon: '🎯', title: 'Drag & drop: feedback', prompt: 'Match each example to its feedback type.', pairs: [
          { term: 'Blood sugar control', match: 'Negative feedback' },
          { term: 'Body temperature', match: 'Negative feedback' },
          { term: 'Childbirth contractions', match: 'Positive feedback' },
          { term: 'Blood clotting', match: 'Positive feedback' },
        ] },
        { type: 'text', icon: '🔬', title: 'Interphase', body: 'The cell spends most of its life in interphase: G1 (grow), S (copy DNA), and G2 (prepare to divide).' },
        { type: 'match', icon: '🧩', title: 'Drag & drop: cell cycle', prompt: 'Match each phase to what happens.', pairs: [
          { term: 'G1', match: 'Cell grows' },
          { term: 'S', match: 'DNA is replicated' },
          { term: 'G2', match: 'Prepares to divide' },
          { term: 'M', match: 'Nucleus divides (mitosis)' },
        ] },
        { type: 'reveal', icon: '🧫', title: 'Mitosis: PMAT', intro: 'The four phases of mitosis. Tap to reveal:', points: [
          'Prophase — chromosomes condense.',
          'Metaphase — chromosomes line up in the middle.',
          'Anaphase — sister chromatids are pulled apart.',
          'Telophase — two new nuclei form (then cytokinesis splits the cell).',
        ] },
        { type: 'flashcard', icon: '🧬', title: 'Quick check', front: 'What does the S phase do?', back: 'In S phase, DNA is replicated so each chromosome has two identical sister chromatids before the cell divides.' },
        { type: 'text', icon: '🛑', title: 'Checkpoints', body: 'Checkpoints (G1, G2, and M) make sure each step finished correctly and DNA is undamaged before the cell continues.' },
        { type: 'flashcard', icon: '⚠️', title: 'Quick check', front: 'What is cancer, in terms of the cell cycle?', back: 'When the genes controlling the cycle are damaged, checkpoints fail and cells divide uncontrollably, forming a tumor.' },
        { type: 'text', icon: '🎉', title: 'Unit 4 wrap-up', body: 'Cells talk to each other with signals, use feedback to stay balanced, and divide through a tightly controlled cycle.' },
      ],
      quizzes: [
        {
          id: 'signaling-feedback',
          title: 'Signaling & Feedback',
          questions: [
            { question: 'The correct order of cell signaling is:', options: ['Response → reception → transduction', 'Reception → transduction → response', 'Transduction → response → reception', 'Reception → response → transduction'], answer: 1, explanation: 'A signal is received, relayed/amplified (transduction), then the cell responds.' },
            { question: 'Negative feedback usually acts to:', options: ['Amplify a change', 'Reverse a change and restore balance', 'Stop all cell activity', 'Copy DNA'], answer: 1, explanation: 'Negative feedback counteracts a change to maintain homeostasis.' },
            { question: 'Which is an example of positive feedback?', options: ['Body temperature regulation', 'Blood glucose control', 'Childbirth contractions', 'Sweating to cool down'], answer: 2, explanation: 'Childbirth contractions amplify until delivery — positive feedback.' },
            { question: 'A molecule that binds to a receptor to start signaling is called a:', options: ['Ligand', 'Ribosome', 'Chromatid', 'Nucleotide'], answer: 0, explanation: 'A ligand (signal molecule) binds a specific receptor protein during reception.' },
            { question: 'Transduction often includes:', options: ['Splitting the cell', 'Amplifying the signal through a pathway', 'Copying DNA', 'Building the cell wall'], answer: 1, explanation: 'Transduction relays and frequently amplifies the signal inside the cell.' },
          ],
        },
        {
          id: 'cell-cycle-quiz',
          title: 'Cell Cycle & Mitosis',
          questions: [
            { question: 'During which phase is DNA replicated?', options: ['G1', 'S', 'G2', 'M'], answer: 1, explanation: 'DNA is copied during the S (synthesis) phase of interphase.' },
            { question: 'Interphase consists of:', options: ['Prophase, metaphase, anaphase', 'G1, S, and G2', 'Mitosis and cytokinesis', 'Only the S phase'], answer: 1, explanation: 'Interphase is G1, S, and G2 — the growing and DNA-copying part of the cycle.' },
            { question: 'During anaphase:', options: ['Chromosomes condense', 'Chromosomes line up in the middle', 'Sister chromatids are pulled apart', 'The cytoplasm splits'], answer: 2, explanation: 'In anaphase, sister chromatids separate and move to opposite poles.' },
            { question: 'Mitosis produces:', options: ['Four genetically different cells', 'Two genetically identical cells', 'Gametes', 'Half the chromosome number'], answer: 1, explanation: 'Mitosis yields two genetically identical daughter cells.' },
            { question: 'Cancer results when:', options: ['Cells stop dividing', 'Checkpoints fail and cells divide uncontrollably', 'DNA is copied correctly', 'A cell enters a resting state'], answer: 1, explanation: 'Damaged cycle-control genes let checkpoints fail, causing uncontrolled division.' },
          ],
        },
      ],
      videos: [
        { id: 'cell-cycle-vid', title: 'The Cell Cycle & Mitosis', description: 'Interphase, the phases of mitosis, and cytokinesis.', type: 'search', src: 'Amoeba Sisters cell cycle and mitosis' },
        { id: 'signaling-vid', title: 'Cell Communication', description: 'Reception, transduction, and response in cell signaling.', type: 'search', src: 'cell signaling reception transduction response biology' },
        { id: 'feedback-vid', title: 'Feedback Mechanisms', description: 'Negative and positive feedback and homeostasis.', type: 'search', src: 'Amoeba Sisters homeostasis positive negative feedback' },
      ],
    },
    {
      id: 'heredity',
      number: 5,
      visuals: [
        { id: 'punnett', component: 'Punnett', title: 'Interactive Punnett Square', caption: 'Pick each parent’s alleles and watch the cross and ratios update.' },
      ],
      title: 'Heredity',
      bigIdea: 'Traits pass from parents to offspring through genes, and we can predict inheritance with probability.',
      summary:
        'Meiosis and genetic variation, Mendel’s laws, Punnett squares, and patterns that go beyond simple dominance.',
      articles: [
        {
          id: 'meiosis',
          title: 'Meiosis & Variation',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'Why meiosis matters',
              paragraphs: [
                'Meiosis is the special cell division that produces gametes (sperm and egg). It halves the chromosome number, turning one diploid cell (2n) into four haploid cells (n), so that fertilization restores the full number.',
              ],
            },
            {
              heading: 'Sources of variation',
              paragraphs: [
                'Meiosis creates genetic variety three ways: crossing over (homologous chromosomes swap segments), independent assortment (chromosome pairs line up randomly), and random fertilization (any sperm can fertilize any egg).',
                'This variation is the raw material for evolution — it makes offspring genetically different from their parents and from each other.',
              ],
            },
          ],
        },
        {
          id: 'mendel',
          title: 'Mendel’s Laws',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Genes, alleles, and traits',
              paragraphs: [
                'A gene is a segment of DNA that codes for a trait; its versions are alleles. Diploid organisms have two alleles per gene. The genotype is the genetic makeup (e.g., Bb); the phenotype is the observable trait.',
                'An organism is homozygous if its two alleles match (BB or bb) and heterozygous if they differ (Bb). A dominant allele masks a recessive one when both are present.',
              ],
            },
            {
              heading: 'The two laws',
              paragraphs: [
                'The law of segregation: the two alleles for a trait separate during gamete formation, so each gamete carries just one.',
                'The law of independent assortment: alleles for different genes are sorted into gametes independently (for genes on different chromosomes).',
              ],
            },
          ],
        },
        {
          id: 'punnett-squares',
          title: 'Punnett Squares',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Predicting offspring',
              paragraphs: [
                'A Punnett square predicts the probability of offspring genotypes from a cross. A monohybrid cross of two heterozygotes (Bb × Bb) gives a 1:2:1 genotype ratio (BB : Bb : bb) and a 3:1 phenotype ratio (dominant : recessive).',
                'A test cross (crossing an unknown dominant phenotype with a homozygous recessive) reveals whether the unknown is homozygous or heterozygous.',
              ],
            },
            {
              heading: 'Dihybrid crosses',
              paragraphs: [
                'Crossing two traits at once (a dihybrid cross of two heterozygotes, e.g., BbEe × BbEe) gives the classic 9:3:3:1 phenotype ratio. Try the interactive Punnett square in this unit’s Visuals to see how single-trait ratios form.',
              ],
            },
          ],
        },
        {
          id: 'beyond-mendel',
          title: 'Beyond Simple Dominance',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Incomplete dominance and codominance',
              paragraphs: [
                'In incomplete dominance, the heterozygote is a blend — a red and a white flower can produce pink. In codominance, both alleles show fully at once, like the A and B antigens in AB blood type.',
              ],
            },
            {
              heading: 'Multiple alleles, sex-linkage, and polygenic traits',
              paragraphs: [
                'Some genes have more than two alleles in the population (the ABO blood-type gene has three). Sex-linked genes sit on the X chromosome, so traits like red-green color blindness appear more often in males.',
                'Polygenic traits (such as height and skin color) are controlled by many genes and show a smooth range of phenotypes rather than a few categories.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'flashcard', icon: '🧬', title: 'Quick check', front: 'Genotype vs phenotype?', back: 'Genotype is the genetic makeup (e.g., Bb). Phenotype is the observable trait it produces (e.g., brown eyes).' },
        { type: 'match', icon: '🎯', title: 'Drag & drop: vocabulary', prompt: 'Match each term to its meaning.', pairs: [
          { term: 'Homozygous', match: 'Two identical alleles (BB or bb)' },
          { term: 'Heterozygous', match: 'Two different alleles (Bb)' },
          { term: 'Dominant', match: 'Allele that masks the other' },
          { term: 'Recessive', match: 'Shown only when homozygous' },
        ] },
        { type: 'reveal', icon: '⚖️', title: 'Mendel’s two laws', intro: 'Tap to reveal:', points: [
          'Segregation — the two alleles separate during gamete formation.',
          'Independent assortment — different genes are sorted independently.',
        ] },
        { type: 'text', icon: '🔢', title: 'The 3:1 ratio', body: 'A Bb × Bb cross gives a 3:1 phenotype ratio (dominant : recessive) and a 1:2:1 genotype ratio (BB : Bb : bb).' },
        { type: 'text', icon: '🧪', title: 'Try the Punnett square', body: 'Head to this unit’s Visuals for an interactive Punnett square — change the parents’ alleles and watch the ratios update.' },
        { type: 'flashcard', icon: '🩸', title: 'Quick check', front: 'What is codominance?', back: 'Both alleles are fully expressed at the same time — for example, type AB blood shows both A and B antigens.' },
        { type: 'match', icon: '🧩', title: 'Drag & drop: inheritance patterns', prompt: 'Match each pattern to an example.', pairs: [
          { term: 'Incomplete dominance', match: 'Red + white → pink flower' },
          { term: 'Codominance', match: 'AB blood type' },
          { term: 'Sex-linked', match: 'Red-green color blindness' },
          { term: 'Polygenic', match: 'Human height' },
        ] },
        { type: 'reveal', icon: '🔀', title: 'Why meiosis makes variety', intro: 'Three sources of variation. Tap to reveal:', points: [
          'Crossing over — homologous chromosomes swap segments.',
          'Independent assortment — chromosome pairs line up randomly.',
          'Random fertilization — any sperm can meet any egg.',
        ] },
        { type: 'flashcard', icon: '🥚', title: 'Quick check', front: 'What does meiosis produce?', back: 'Four haploid gametes (n) from one diploid cell (2n), so fertilization restores the full chromosome number.' },
        { type: 'text', icon: '🎉', title: 'Unit 5 wrap-up', body: 'Genes come in alleles, meiosis shuffles them, and Punnett squares let us predict how traits are inherited.' },
      ],
      quizzes: [
        {
          id: 'mendelian',
          title: 'Mendelian Genetics',
          questions: [
            { question: 'An organism’s observable traits are its:', options: ['Genotype', 'Phenotype', 'Allele', 'Karyotype'], answer: 1, explanation: 'Phenotype is the observable trait; genotype is the underlying genetic makeup.' },
            { question: 'In a Bb × Bb cross, what fraction of offspring show the recessive phenotype?', options: ['1/4', '1/2', '3/4', '0'], answer: 0, explanation: 'The 3:1 ratio means 1/4 are bb and show the recessive trait.' },
            { question: 'A heterozygous genotype is written as:', options: ['BB', 'bb', 'Bb', 'B'], answer: 2, explanation: 'Heterozygous means two different alleles: Bb.' },
            { question: 'The law of segregation states that:', options: ['Different genes assort independently', 'The two alleles for a trait separate during gamete formation', 'Dominant alleles are always expressed', 'DNA replicates before mitosis'], answer: 1, explanation: 'Each gamete receives only one of the two alleles for each trait.' },
            { question: 'A cross of Bb × bb produces what phenotype ratio?', options: ['3 : 1', '1 : 1', 'All dominant', '9 : 3 : 3 : 1'], answer: 1, explanation: 'Bb × bb gives 1/2 Bb (dominant) and 1/2 bb (recessive) — a 1:1 ratio.' },
          ],
        },
        {
          id: 'beyond-mendel-quiz',
          title: 'Beyond Mendel & Meiosis',
          questions: [
            { question: 'When the heterozygote is a blend (red + white → pink), the pattern is:', options: ['Codominance', 'Incomplete dominance', 'Polygenic', 'Sex-linked'], answer: 1, explanation: 'Incomplete dominance blends the two phenotypes.' },
            { question: 'Type AB blood is an example of:', options: ['Incomplete dominance', 'Codominance', 'Polygenic inheritance', 'Segregation'], answer: 1, explanation: 'Both A and B alleles are fully expressed — codominance.' },
            { question: 'Meiosis produces cells that are:', options: ['Diploid and identical', 'Haploid and genetically varied', 'The same as the parent cell', 'Unable to reproduce'], answer: 1, explanation: 'Meiosis makes haploid, genetically varied gametes.' },
            { question: 'Which is a source of genetic variation in meiosis?', options: ['DNA replication', 'Crossing over', 'Cytokinesis', 'Active transport'], answer: 1, explanation: 'Crossing over (plus independent assortment and random fertilization) creates variation.' },
            { question: 'Sex-linked recessive traits like color blindness appear more often in males because:', options: ['Males have two X chromosomes', 'Males have only one X chromosome', 'The trait is on the Y chromosome', 'Females cannot carry the allele'], answer: 1, explanation: 'Males have one X, so a single recessive allele on it is expressed.' },
          ],
        },
      ],
      videos: [
        { id: 'punnett-vid', title: 'Punnett Squares', description: 'How to set up and read monohybrid Punnett squares.', type: 'search', src: 'Amoeba Sisters punnett squares' },
        { id: 'meiosis-vid', title: 'Meiosis', description: 'How gametes form and where genetic variation comes from.', type: 'search', src: 'Amoeba Sisters meiosis' },
        { id: 'non-mendelian-vid', title: 'Beyond Mendel', description: 'Incomplete dominance, codominance, and more.', type: 'search', src: 'Amoeba Sisters incomplete and codominance' },
      ],
    },
    {
      id: 'gene-expression',
      number: 6,
      visuals: [
        { id: 'central-dogma', component: 'CentralDogma', title: 'The Central Dogma', caption: 'Click each stage of DNA → mRNA → protein.' },
      ],
      title: 'Gene Expression & Regulation',
      bigIdea: 'Genes are expressed by copying DNA into RNA and translating it into proteins, and cells control which genes are on.',
      summary:
        'How DNA is replicated, how genes are transcribed and translated into proteins, how cells regulate gene expression, and how mutations arise.',
      articles: [
        {
          id: 'dna-replication',
          title: 'DNA Structure & Replication',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'The double helix',
              paragraphs: [
                'DNA is a double helix — two strands twisted together. Each strand is a chain of nucleotides, and the strands are held together by base pairing: adenine (A) with thymine (T), and cytosine (C) with guanine (G).',
                'Because A always pairs with T and C with G, the two strands are complementary: each one carries the information to rebuild the other.',
              ],
            },
            {
              heading: 'Semiconservative replication',
              paragraphs: [
                'Before a cell divides, DNA is copied. The helix unzips, and each old strand serves as a template for a new complementary strand built by DNA polymerase.',
                'The result is two identical DNA molecules, each with one old strand and one new strand — which is why replication is called “semiconservative.”',
              ],
            },
          ],
        },
        {
          id: 'transcription',
          title: 'Transcription',
          readingTime: '4 min read',
          sections: [
            {
              heading: 'DNA to RNA',
              paragraphs: [
                'Transcription copies a gene from DNA into messenger RNA (mRNA). It happens in the nucleus, where the enzyme RNA polymerase reads the DNA template and builds a complementary RNA strand.',
                'RNA is single-stranded and uses the base uracil (U) instead of thymine (T). The finished mRNA carries the gene’s instructions out to the cytoplasm.',
              ],
            },
          ],
        },
        {
          id: 'translation',
          title: 'Translation',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'RNA to protein',
              paragraphs: [
                'Translation builds a protein from the mRNA message at a ribosome. The mRNA is read in three-base groups called codons, and each codon specifies one amino acid.',
                'Transfer RNA (tRNA) molecules have anticodons that pair with codons and carry the matching amino acids. The amino acids link together into a polypeptide, which folds into a protein.',
              ],
            },
            {
              heading: 'The genetic code',
              paragraphs: [
                'The start codon AUG begins translation; stop codons end it. The genetic code is nearly universal — almost all organisms use the same codons for the same amino acids, which is strong evidence of common ancestry.',
              ],
            },
          ],
        },
        {
          id: 'regulation-mutations',
          title: 'Regulation & Mutations',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Turning genes on and off',
              paragraphs: [
                'Every cell has the same DNA, but cells differ because they express different genes. Regulating which genes are on lets one genome build many cell types.',
                'In bacteria, groups of genes called operons (such as the lac operon) are switched on or off together depending on what the cell needs.',
              ],
            },
            {
              heading: 'Mutations',
              paragraphs: [
                'A mutation is a change in the DNA sequence. Point mutations change a single base; insertions or deletions can cause a frameshift that shifts how every following codon is read.',
                'Mutations can be harmful, neutral, or occasionally helpful. Helpful variations are the raw material that natural selection acts on.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'reveal', icon: '🧬', title: 'The central dogma', intro: 'Tap to reveal how information flows:', points: [
          'DNA stores the instructions.',
          'Transcription copies a gene into mRNA (in the nucleus).',
          'Translation builds a protein from the mRNA (at the ribosome).',
        ] },
        { type: 'match', icon: '🎯', title: 'Drag & drop: base pairing', prompt: 'Match each DNA base to what it pairs with.', pairs: [
          { term: 'Adenine (A)', match: 'Thymine (T)' },
          { term: 'Cytosine (C)', match: 'Guanine (G)' },
          { term: 'Guanine (G)', match: 'Cytosine (C)' },
          { term: 'Thymine (T)', match: 'Adenine (A)' },
        ] },
        { type: 'flashcard', icon: '🔁', title: 'Quick check', front: 'Transcription vs translation?', back: 'Transcription copies DNA into mRNA (in the nucleus). Translation reads mRNA to build a protein (at the ribosome).' },
        { type: 'text', icon: '🪜', title: 'Semiconservative replication', body: 'DNA unzips and each old strand templates a new one, giving two copies that each keep one original strand.' },
        { type: 'match', icon: '🧩', title: 'Drag & drop: where it happens', prompt: 'Match each process to its location.', pairs: [
          { term: 'Transcription', match: 'Nucleus' },
          { term: 'Translation', match: 'Ribosome' },
          { term: 'DNA replication', match: 'Nucleus (before division)' },
        ] },
        { type: 'flashcard', icon: '🔤', title: 'Quick check', front: 'What is a codon?', back: 'A group of three mRNA bases that codes for one amino acid. AUG is the start codon; some codons signal stop.' },
        { type: 'text', icon: '🎚️', title: 'Gene regulation', body: 'All your cells share the same DNA — they differ because each turns on a different set of genes.' },
        { type: 'reveal', icon: '✏️', title: 'Mutations', intro: 'Tap to reveal types and effects:', points: [
          'Point mutation — one base changes.',
          'Frameshift — an insertion/deletion shifts how codons are read.',
          'Effects can be harmful, neutral, or occasionally helpful.',
        ] },
        { type: 'flashcard', icon: '🌍', title: 'Quick check', front: 'Why is the genetic code “universal” important?', back: 'Almost all organisms use the same codons for the same amino acids — strong evidence that life shares a common ancestor.' },
        { type: 'text', icon: '🎉', title: 'Unit 6 wrap-up', body: 'Genes are expressed by transcribing DNA to mRNA and translating it into proteins — and cells fine-tune which genes are on.' },
      ],
      quizzes: [
        {
          id: 'dna-transcription',
          title: 'DNA & Transcription',
          questions: [
            { question: 'In DNA, cytosine (C) pairs with:', options: ['Adenine', 'Thymine', 'Guanine', 'Uracil'], answer: 2, explanation: 'C pairs with G; A pairs with T.' },
            { question: 'DNA replication is described as semiconservative because each new molecule has:', options: ['Two new strands', 'Two old strands', 'One old and one new strand', 'No strands'], answer: 2, explanation: 'Each daughter molecule keeps one original strand and one new strand.' },
            { question: 'Transcription produces:', options: ['DNA', 'mRNA', 'A protein', 'A ribosome'], answer: 1, explanation: 'Transcription copies a gene into messenger RNA.' },
            { question: 'Which base does RNA use in place of thymine?', options: ['Adenine', 'Cytosine', 'Uracil', 'Guanine'], answer: 2, explanation: 'RNA uses uracil (U) instead of thymine (T).' },
            { question: 'Transcription takes place in the:', options: ['Ribosome', 'Nucleus', 'Mitochondrion', 'Cell membrane'], answer: 1, explanation: 'In eukaryotes, transcription occurs in the nucleus where the DNA is.' },
          ],
        },
        {
          id: 'translation-regulation',
          title: 'Translation & Regulation',
          questions: [
            { question: 'A codon consists of how many mRNA bases?', options: ['One', 'Two', 'Three', 'Four'], answer: 2, explanation: 'Each codon is three bases and specifies one amino acid.' },
            { question: 'Translation builds a protein at the:', options: ['Nucleus', 'Ribosome', 'Golgi', 'Vacuole'], answer: 1, explanation: 'Ribosomes read mRNA and assemble amino acids into a protein.' },
            { question: 'tRNA molecules:', options: ['Store DNA', 'Carry amino acids to the ribosome', 'Replicate DNA', 'Form the cell wall'], answer: 1, explanation: 'tRNA matches codons with its anticodon and delivers the right amino acid.' },
            { question: 'Different cell types in your body differ mainly because they:', options: ['Have different DNA', 'Express different genes', 'Have no nucleus', 'Cannot divide'], answer: 1, explanation: 'Cells share the same DNA but regulate which genes are turned on.' },
            { question: 'A mutation that inserts or deletes a base, shifting how codons are read, is a:', options: ['Point mutation', 'Frameshift mutation', 'Silent mutation', 'Crossing over'], answer: 1, explanation: 'Insertions/deletions cause frameshift mutations that change every following codon.' },
          ],
        },
      ],
      videos: [
        { id: 'dna-replication-vid', title: 'DNA Replication', description: 'How DNA copies itself before a cell divides.', type: 'search', src: 'Amoeba Sisters DNA replication' },
        { id: 'transcription-translation-vid', title: 'Transcription & Translation', description: 'From gene to protein, step by step.', type: 'search', src: 'Amoeba Sisters protein synthesis transcription translation' },
        { id: 'mutations-vid', title: 'Mutations', description: 'Point and frameshift mutations and their effects.', type: 'search', src: 'Amoeba Sisters mutations' },
      ],
    },
    {
      id: 'natural-selection',
      number: 7,
      visuals: [
        { id: 'natural-selection', component: 'NaturalSelection', title: 'How Natural Selection Works', caption: 'Click each step of the process.' },
      ],
      title: 'Natural Selection',
      bigIdea: 'Populations evolve over time as natural selection acts on heritable variation.',
      summary:
        'Darwin’s mechanism of natural selection, the evidence for evolution, how allele frequencies change in populations, and how new species form.',
      articles: [
        {
          id: 'darwin',
          title: 'Darwin & Natural Selection',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'The core idea',
              paragraphs: [
                'Charles Darwin proposed that populations change over time through natural selection. It rests on a few facts: individuals vary in heritable traits, more offspring are produced than can survive, and organisms compete for limited resources.',
                'As a result, individuals with traits that fit the environment better tend to survive and reproduce more — so those traits become more common over generations. This is often summarized as “descent with modification.”',
              ],
            },
            {
              heading: 'Fitness and adaptation',
              paragraphs: [
                'In biology, fitness means reproductive success — how many surviving offspring an individual produces, not physical strength. Traits that raise fitness in a given environment are called adaptations.',
              ],
            },
          ],
        },
        {
          id: 'evidence',
          title: 'Evidence for Evolution',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Many independent lines of evidence',
              paragraphs: [
                'The fossil record shows how life has changed over time. Homologous structures (like the similar bones in a human arm, whale flipper, and bat wing) point to common ancestry, while analogous structures show similar solutions evolving separately.',
                'Embryology, biogeography (where species live), and especially molecular evidence — shared DNA and the near-universal genetic code — all independently support evolution.',
              ],
            },
          ],
        },
        {
          id: 'hardy-weinberg',
          title: 'Population Genetics',
          readingTime: '6 min read',
          sections: [
            {
              heading: 'Evolution happens in populations',
              paragraphs: [
                'Individuals don’t evolve — populations do. Evolution is a change in allele frequencies (how common each allele is) over generations.',
                'The Hardy-Weinberg principle describes a population that is NOT evolving. It holds only under five conditions: no mutation, no natural selection, no gene flow, random mating, and a very large population.',
              ],
            },
            {
              heading: 'What drives change',
              paragraphs: [
                'When those conditions are broken, allele frequencies shift. The main causes are natural selection, genetic drift (random change, strong in small populations), gene flow (migration), mutation, and nonrandom mating.',
              ],
            },
          ],
        },
        {
          id: 'speciation',
          title: 'Speciation & Phylogeny',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'How new species form',
              paragraphs: [
                'A species is generally a group that can interbreed and produce fertile offspring. Speciation happens when populations become reproductively isolated and their gene pools diverge.',
                'In allopatric speciation a physical barrier separates populations; in sympatric speciation groups diverge without a physical barrier.',
              ],
            },
            {
              heading: 'Phylogenetic trees',
              paragraphs: [
                'A phylogenetic tree is a diagram of evolutionary relationships. Branch points represent common ancestors, and closely related species share a more recent ancestor.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'reveal', icon: '🧬', title: 'Natural selection in 4 steps', intro: 'Tap to reveal each step:', points: [
          'Variation — individuals differ in heritable traits.',
          'Overproduction — more offspring are born than can survive.',
          'Selection — the best-suited individuals survive and reproduce.',
          'Adaptation — helpful traits become more common over generations.',
        ] },
        { type: 'flashcard', icon: '💪', title: 'Quick check', front: 'What does “fitness” mean in biology?', back: 'Reproductive success — how many surviving offspring an organism produces. It’s not about physical strength.' },
        { type: 'match', icon: '🎯', title: 'Drag & drop: evidence', prompt: 'Match each type of evidence to an example.', pairs: [
          { term: 'Fossils', match: 'Show change over time' },
          { term: 'Homologous structures', match: 'Arm, flipper, bat wing' },
          { term: 'Molecular', match: 'Shared DNA & genetic code' },
          { term: 'Biogeography', match: 'Where species live' },
        ] },
        { type: 'flashcard', icon: '🦴', title: 'Quick check', front: 'Homologous vs analogous structures?', back: 'Homologous structures share an evolutionary origin (common ancestor). Analogous structures have similar function but evolved separately.' },
        { type: 'text', icon: '📊', title: 'Evolution = changing allele frequencies', body: 'Individuals don’t evolve — populations do. Evolution is a change in how common each allele is over generations.' },
        { type: 'reveal', icon: '⚖️', title: 'Hardy-Weinberg conditions', intro: 'A population is NOT evolving only if all five hold. Tap to reveal:', points: [
          'No mutation.',
          'No natural selection.',
          'No gene flow (migration).',
          'Random mating.',
          'Very large population.',
        ] },
        { type: 'match', icon: '🧩', title: 'Drag & drop: what drives change', prompt: 'Match each cause to its description.', pairs: [
          { term: 'Genetic drift', match: 'Random change (small populations)' },
          { term: 'Gene flow', match: 'Migration between populations' },
          { term: 'Natural selection', match: 'Fitter traits favored' },
          { term: 'Mutation', match: 'New alleles arise' },
        ] },
        { type: 'flashcard', icon: '🏝️', title: 'Quick check', front: 'What is allopatric speciation?', back: 'New species form when a physical barrier separates populations, so their gene pools diverge over time.' },
        { type: 'text', icon: '🌳', title: 'Phylogenetic trees', body: 'Trees show evolutionary relationships — branch points are common ancestors, and closer branches share a more recent ancestor.' },
        { type: 'text', icon: '🎉', title: 'Unit 7 wrap-up', body: 'Heritable variation plus natural selection changes populations over time — and many lines of evidence record it.' },
      ],
      quizzes: [
        {
          id: 'selection-evidence',
          title: 'Natural Selection & Evidence',
          questions: [
            { question: 'In biology, fitness refers to:', options: ['Physical strength', 'Reproductive success', 'Body size', 'Running speed'], answer: 1, explanation: 'Fitness is reproductive success — how many surviving offspring an organism produces.' },
            { question: 'Similar bones in a human arm, whale flipper, and bat wing are:', options: ['Analogous structures', 'Homologous structures', 'Vestigial organs', 'Mutations'], answer: 1, explanation: 'Shared structure from a common ancestor makes them homologous.' },
            { question: 'Natural selection acts on variation that is:', options: ['Learned', 'Heritable', 'Always harmful', 'Identical in all individuals'], answer: 1, explanation: 'Only heritable variation can be passed on and selected over generations.' },
            { question: 'Which is the strongest molecular evidence for common ancestry?', options: ['Body size', 'Shared DNA and a near-universal genetic code', 'Habitat', 'Color'], answer: 1, explanation: 'Shared genetic material and code across life point to a common ancestor.' },
            { question: 'Darwin’s phrase for evolution was:', options: ['Spontaneous generation', 'Descent with modification', 'Use and disuse', 'Survival of the largest'], answer: 1, explanation: 'Darwin described evolution as “descent with modification.”' },
          ],
        },
        {
          id: 'populations-speciation',
          title: 'Populations & Speciation',
          questions: [
            { question: 'Evolution is best defined as a change in:', options: ['An individual’s traits', 'Allele frequencies in a population', 'The weather', 'A single gene in one cell'], answer: 1, explanation: 'Evolution is a change in allele frequencies in a population over time.' },
            { question: 'Hardy-Weinberg equilibrium describes a population that is:', options: ['Rapidly evolving', 'NOT evolving', 'Going extinct', 'Mutating constantly'], answer: 1, explanation: 'It models a non-evolving population under five specific conditions.' },
            { question: 'Genetic drift has the biggest effect in:', options: ['Very large populations', 'Small populations', 'Populations with no mutations', 'Plants only'], answer: 1, explanation: 'Random changes in allele frequency matter most when populations are small.' },
            { question: 'Speciation requires:', options: ['Reproductive isolation', 'Larger body size', 'More mutations than usual', 'A warmer climate'], answer: 0, explanation: 'When populations can no longer interbreed, their gene pools diverge into separate species.' },
            { question: 'On a phylogenetic tree, a branch point represents:', options: ['A mutation', 'A common ancestor', 'Extinction', 'A single gene'], answer: 1, explanation: 'Branch points show where lineages share a common ancestor.' },
          ],
        },
      ],
      videos: [
        { id: 'natural-selection-vid', title: 'Natural Selection', description: 'Darwin’s mechanism explained simply.', type: 'search', src: 'Amoeba Sisters natural selection' },
        { id: 'evidence-evolution-vid', title: 'Evidence for Evolution', description: 'Fossils, homology, molecular evidence, and more.', type: 'search', src: 'Amoeba Sisters evidence of evolution' },
        { id: 'hardy-weinberg-vid', title: 'Hardy-Weinberg', description: 'Population genetics and allele frequencies.', type: 'search', src: 'Bozeman science Hardy-Weinberg equilibrium' },
      ],
    },
    {
      id: 'ecology',
      number: 8,
      visuals: [
        { id: 'energy-pyramid', component: 'EnergyPyramid', title: 'Energy Pyramid', caption: 'Click each trophic level to see how energy flows through an ecosystem.' },
      ],
      title: 'Ecology',
      bigIdea: 'Energy flows and matter cycles through ecosystems, and populations interact within communities.',
      summary:
        'How energy moves through food webs, how nutrients cycle, how populations grow, and how organisms interact — plus human impact.',
      articles: [
        {
          id: 'energy-flow',
          title: 'Energy Flow & Trophic Levels',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Producers, consumers, decomposers',
              paragraphs: [
                'Producers (plants and algae) capture energy from the sun through photosynthesis. Consumers eat other organisms: herbivores (primary consumers) eat producers, and carnivores (secondary and tertiary consumers) eat other consumers.',
                'Decomposers (bacteria and fungi) break down dead organisms and waste, returning nutrients to the ecosystem.',
              ],
            },
            {
              heading: 'Food webs and the 10% rule',
              paragraphs: [
                'A food chain shows one path of energy; a food web connects many overlapping chains. Energy flows one way — from the sun, through producers, up to consumers.',
                'Only about 10% of the energy at one trophic level passes to the next; the rest is lost as heat or used for life processes. This is why energy pyramids narrow toward the top and food chains are short.',
              ],
            },
          ],
        },
        {
          id: 'cycles',
          title: 'Biogeochemical Cycles',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'Matter cycles (energy does not)',
              paragraphs: [
                'Unlike energy, which flows through and is lost, matter is recycled. In the carbon cycle, photosynthesis removes CO2 from the air and respiration and combustion return it.',
                'In the nitrogen cycle, bacteria convert nitrogen gas into forms plants can use. The water cycle moves water through evaporation, condensation, and precipitation.',
              ],
            },
          ],
        },
        {
          id: 'population-ecology',
          title: 'Population Ecology',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'How populations grow',
              paragraphs: [
                'With unlimited resources, a population shows exponential growth — a fast J-shaped curve. In reality, resources are limited.',
                'Logistic growth produces an S-shaped curve that levels off at the carrying capacity (K) — the maximum population the environment can support. Limiting factors (food, space, disease, predators) hold populations near K.',
              ],
            },
          ],
        },
        {
          id: 'communities',
          title: 'Communities & Human Impact',
          readingTime: '5 min read',
          sections: [
            {
              heading: 'How species interact',
              paragraphs: [
                'In competition, organisms vie for the same resource. In predation, one organism eats another. In symbiosis, species live closely together: mutualism (both benefit), commensalism (one benefits, the other is unaffected), and parasitism (one benefits, the other is harmed).',
              ],
            },
            {
              heading: 'Human impact',
              paragraphs: [
                'Humans affect ecosystems through habitat destruction, pollution, introducing invasive species, and adding greenhouse gases that drive climate change. These reduce biodiversity, which makes ecosystems less stable.',
              ],
            },
          ],
        },
      ],
      slides: [
        { type: 'match', icon: '🎯', title: 'Drag & drop: trophic levels', prompt: 'Match each level to an example.', pairs: [
          { term: 'Producer', match: 'Grass' },
          { term: 'Primary consumer', match: 'Rabbit' },
          { term: 'Secondary consumer', match: 'Snake' },
          { term: 'Decomposer', match: 'Fungi' },
        ] },
        { type: 'reveal', icon: '🔺', title: 'The 10% rule', intro: 'Tap to reveal how energy moves up:', points: [
          'Only ~10% of energy passes to the next trophic level.',
          'The rest is lost as heat or used for life processes.',
          'That’s why pyramids narrow at the top and food chains are short.',
        ] },
        { type: 'flashcard', icon: '🔄', title: 'Quick check', front: 'Does energy or matter cycle in an ecosystem?', back: 'Matter (like carbon and nitrogen) cycles and is reused. Energy flows one way and is gradually lost as heat.' },
        { type: 'text', icon: '🌳', title: 'Producers power it all', body: 'Producers capture the sun’s energy through photosynthesis, forming the base of nearly every food web.' },
        { type: 'flashcard', icon: '📈', title: 'Quick check', front: 'Exponential vs logistic growth?', back: 'Exponential growth is a fast J-curve with unlimited resources. Logistic growth is an S-curve that levels off at the carrying capacity (K).' },
        { type: 'match', icon: '🧩', title: 'Drag & drop: symbiosis', prompt: 'Match each relationship to who benefits.', pairs: [
          { term: 'Mutualism', match: 'Both species benefit' },
          { term: 'Commensalism', match: 'One benefits, other unaffected' },
          { term: 'Parasitism', match: 'One benefits, other harmed' },
          { term: 'Predation', match: 'One eats the other' },
        ] },
        { type: 'reveal', icon: '♻️', title: 'Nutrient cycles', intro: 'Tap to reveal:', points: [
          'Carbon cycle — photosynthesis removes CO2; respiration returns it.',
          'Nitrogen cycle — bacteria make nitrogen usable for plants.',
          'Water cycle — evaporation, condensation, precipitation.',
        ] },
        { type: 'text', icon: '🌡️', title: 'Carrying capacity', body: 'Carrying capacity (K) is the largest population an environment can support. Limiting factors hold populations near K.' },
        { type: 'flashcard', icon: '🌎', title: 'Quick check', front: 'How do humans reduce ecosystem stability?', back: 'Habitat loss, pollution, invasive species, and climate change reduce biodiversity, which makes ecosystems less stable.' },
        { type: 'text', icon: '🎉', title: 'Unit 8 wrap-up', body: 'Energy flows up through trophic levels, matter cycles, populations grow toward carrying capacity, and species interact in communities.' },
      ],
      quizzes: [
        {
          id: 'energy-ecosystems',
          title: 'Energy & Ecosystems',
          questions: [
            { question: 'About how much energy passes from one trophic level to the next?', options: ['1%', '10%', '50%', '90%'], answer: 1, explanation: 'Roughly 10% transfers up; the rest is lost mainly as heat.' },
            { question: 'Organisms that capture energy from the sun are:', options: ['Consumers', 'Producers', 'Decomposers', 'Predators'], answer: 1, explanation: 'Producers (plants and algae) photosynthesize and form the base of food webs.' },
            { question: 'In an ecosystem, energy:', options: ['Cycles endlessly', 'Flows one way and is lost as heat', 'Is created by consumers', 'Stays constant forever'], answer: 1, explanation: 'Energy flows one way from the sun and is gradually lost; matter is what cycles.' },
            { question: 'Decomposers are important because they:', options: ['Capture sunlight', 'Return nutrients to the ecosystem', 'Eat only producers', 'Produce oxygen'], answer: 1, explanation: 'Decomposers break down dead matter and recycle nutrients.' },
            { question: 'In the carbon cycle, photosynthesis:', options: ['Releases CO2', 'Removes CO2 from the air', 'Has no effect on carbon', 'Produces nitrogen'], answer: 1, explanation: 'Photosynthesis takes in CO2; respiration and combustion release it.' },
          ],
        },
        {
          id: 'populations-communities',
          title: 'Populations & Communities',
          questions: [
            { question: 'Logistic growth levels off at the:', options: ['Trophic level', 'Carrying capacity', 'Biome', 'Food web'], answer: 1, explanation: 'Carrying capacity (K) is the maximum population the environment can support.' },
            { question: 'A J-shaped curve represents:', options: ['Logistic growth', 'Exponential growth', 'A stable population', 'Extinction'], answer: 1, explanation: 'Exponential (J-shaped) growth occurs with unlimited resources.' },
            { question: 'A relationship where both species benefit is:', options: ['Parasitism', 'Commensalism', 'Mutualism', 'Predation'], answer: 2, explanation: 'In mutualism, both partners benefit.' },
            { question: 'In parasitism:', options: ['Both benefit', 'One benefits and the other is harmed', 'Neither is affected', 'Both are harmed'], answer: 1, explanation: 'A parasite benefits at the expense of its host.' },
            { question: 'Loss of biodiversity tends to make ecosystems:', options: ['More stable', 'Less stable', 'Unchanged', 'Larger'], answer: 1, explanation: 'Lower biodiversity generally makes ecosystems less stable and resilient.' },
          ],
        },
      ],
      videos: [
        { id: 'ecological-relationships-vid', title: 'Ecological Relationships', description: 'Competition, predation, and symbiosis.', type: 'search', src: 'Amoeba Sisters ecological relationships' },
        { id: 'food-webs-vid', title: 'Food Webs & Energy', description: 'Trophic levels, food webs, and the 10% rule.', type: 'search', src: 'Amoeba Sisters food webs energy pyramid' },
        { id: 'population-ecology-vid', title: 'Population Ecology', description: 'Exponential vs logistic growth and carrying capacity.', type: 'search', src: 'population ecology exponential logistic growth' },
      ],
    },
  ],
  videos: [
    {
      id: 'intro-to-cells',
      title: 'Introduction to Cells',
      description: 'A friendly overview of cell types and organelles (pairs with the Cell Structure unit).',
      type: 'search',
      src: 'Amoeba Sisters cells introduction',
    },
    {
      id: 'cellular-respiration-overview',
      title: 'Cellular Respiration Overview',
      description: 'Glycolysis, the Krebs cycle, and the electron transport chain.',
      type: 'search',
      src: 'Amoeba Sisters cellular respiration',
    },
  ],
}
