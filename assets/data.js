/*
 * ============================================================================
 *  RTG 3251 "From Omics to Mechanisms" – site content & configuration
 *  Edit this file only; no other file needs to change for routine updates.
 *
 *  upload:   heiBOX (Seafile) *upload link* for that position, e.g.
 *            "https://heibox.uni-heidelberg.de/u/d/xxxxxxxxxxxxxxxxxx/"
 *            Leave "" until the link exists (the Apply button then shows
 *            "opening soon"). Only links on heibox.uni-heidelberg.de are accepted.
 * ============================================================================
 */
window.GRK = {
  site: {
    title: "From Omics to Mechanisms",
    short: "RTG 3251",
    subtitle: "DFG Research Training Group · Heidelberg University / BioQuant",
    fundingPeriod: "2027–2031",
    contactEmail: "dirk.grimm@bioquant.uni-heidelberg.de", // TODO: replace with RTG office address
    deadline: "",            // e.g. "31 January 2027" – leave "" to show "to be announced"
    deadlineISO: "",         // optional, e.g. "2027-01-31" – closes the Apply buttons after that day
    allowedUploadHost: "heibox.uni-heidelberg.de"
  },

  roles: {
    EXP: {
      label: "Experimental",
      short: "Experiments",
      profile:
        "Bioscientist (MSc or equivalent) with a background in the application field and the relevant experimental skill set; interest in quantitative, high-throughput readouts and in working closely with computational colleagues."
    },
    DAT: {
      label: "Data analysis",
      short: "Data analysis",
      profile:
        "Bioinformatician or data scientist with a biological focus (MSc or equivalent); alternatively a bioscientist with prior interdisciplinary training. Solid programming (R/Python) and statistics."
    },
    MOD: {
      label: "Modeling",
      short: "Modeling",
      profile:
        "MSc or equivalent in computational biology, physics, mathematics or a related quantitative field, with genuine interest and additional qualification in the life sciences; alternatively a biosciences degree followed by an interdisciplinary Master."
    }
  },

  // Start dates follow the funding plan: experiments and data analysis in year 1, modeling one year later.
  starts: {
    EXP: "Planned start: 2027",
    DAT: "Planned start: 2027",
    MOD: "Planned start: 2028"
  },

  projects: [
    {
      id: "p1",
      code: "P1",
      name: "DECON",
      title: "Spatio-temporal deconvolution of neuroblastoma evolution",
      system: "Human neuroblastoma · cell lines · patient tissue",
      hue: "p1",
      summary:
        "Neuroblastoma, a common childhood cancer, ranges from spontaneous regression to aggressive disease. The key event behind high-risk disease is the acquisition of a telomere maintenance mechanism (TMM) – yet its spatial dimension is unexplored. DECON builds the first spatially resolved map of neuroblastoma evolution by combining Xenium spatial transcriptomics with single-cell TMM readouts across 18 patient samples, extends a population-genetics framework to space with agent-based models, and closes the loop with inducible cell-line experiments.",
      keywords: ["Spatial transcriptomics", "Single-cell multi-omics", "Clonal evolution", "Agent-based models", "Cancer genomics"],
      pis: [
        { name: "Karsten Rippe", title: "Prof. Dr.", role: "EXP", area: "Functional epigenome organization, single-cell/spatial multi-omics, tumor heterogeneity" },
        { name: "Carl Herrmann", title: "Prof. Dr.", role: "DAT", area: "Statistical data analysis, multi-omics integration, machine learning" },
        { name: "Thomas Höfer", title: "Prof. Dr.", role: "MOD", area: "Mathematical modeling of biological processes, theoretical systems biology (DKFZ)" }
      ],
      positions: [
        {
          role: "EXP", supervisor: "Karsten Rippe", upload: "",
          text: "Dissect how telomere maintenance mechanisms (ALT, MYCN) are switched on over time. You will run time-course experiments in inducible cell-line systems with single-cell multi-omics (scRNA-seq, scATAC-seq, ALT-FISH) and co-culture them with NK cells, T cells and macrophages to test how the microenvironment shapes clonal evolution – delivering the parameters for the spatial models."
        },
        {
          role: "DAT", supervisor: "Carl Herrmann", upload: "",
          text: "Integrate Xenium spatial transcriptomics with single-cell RNA and chromatin data into a multi-layered map of tumor evolution: clonal deconvolution, transcription-factor activity mapped onto tissue, cell–cell communication and niche analysis – with strong emphasis on reproducible, well-documented pipelines."
        },
        {
          role: "MOD", supervisor: "Thomas Höfer", upload: "",
          text: "Extend a validated population-genetics framework of tumor evolution into space with agent-based models of clonal expansion, TMM heterogeneity and niche-dependent fitness. Models are parameterized with data from the team and validated on paired pre-/post-treatment samples in three integration cycles."
        }
      ]
    },
    {
      id: "p2",
      code: "P2",
      name: "REVIVE",
      title: "Key metabolic processes controlling spore revival in Bacillus subtilis",
      system: "Bacteria · Bacillus subtilis spores",
      hue: "p2",
      summary:
        "Bacterial endospores can stay dormant for years and revive on demand – essential for biotechnology, undesirable in food. REVIVE studies the metabolic “boot-up sequence” of reviving spores with multi-omics time series and reporter assays, develops statistical methods to integrate them, and couples the data to genome-scale and kinetic models to find chokepoints for intervention.",
      keywords: ["Proteomics & metabolomics", "Time-series statistics", "Flux balance analysis", "Kinetic modeling", "Microbial systems biology"],
      pis: [
        { name: "Ilka Bischofs", title: "Dr.", role: "EXP", area: "Systems and synthetic biology of Bacilli" },
        { name: "Simon Anders", title: "JProf. Dr.", role: "DAT", area: "Statistical methods for omics data analysis" },
        { name: "Sven Sahle", title: "Dr.", role: "MOD", area: "Computational modeling, algorithm development (COPASI)" }
      ],
      positions: [
        {
          role: "EXP", supervisor: "Ilka Bischofs", upload: "",
          text: "Monitor metabolites and proteome composition of dormant and reviving spores over time with shotgun proteomics and targeted LC-MS/MS metabolomics, perturb revival with inhibitors, nutrient spike-ins and mutants from a barcoded deletion library, and add redox-reporter assays and single-spore time-lapse microscopy."
        },
        {
          role: "DAT", supervisor: "Simon Anders", upload: "",
          text: "Develop a Bayesian method that infers the order in which enzymes and metabolites appear from sparse, noisy omics time series – with proper uncertainty quantification, GPU-accelerated MCMC, handling of mass-spectrometry dropouts and the B. subtilis metabolic network as prior."
        },
        {
          role: "MOD", supervisor: "Sven Sahle", upload: "",
          text: "Adapt flux balance analysis to the non-steady state of metabolic restart from dormancy, and build a detailed kinetic model of L-alanine uptake, glycolysis and TCA cycle. Redox markers in the model bridge high-resolution reporter data and low-resolution omics, producing predictions for the experiments."
        }
      ]
    },
    {
      id: "p3",
      code: "P3",
      name: "ViroVecFit",
      title: "Multi-omics data integration to dissect and evolve viral gene-therapy vectors",
      system: "AAV vectors · hiPSC heart organoids · zebrafish · mouse",
      hue: "p3",
      summary:
        "Safe, tissue-specific AAV vectors are the key to human gene therapy, but their selection is slow and translates poorly from animals to humans. ViroVecFit combines high-throughput capsid screening in cardiac organoids, zebrafish embryos and mice with spatio-temporal multi-omics and mechanistic virus–host models to predict which vectors will work – a “screen – interpret – validate” cycle.",
      keywords: ["AAV gene therapy", "Cardiac organoids", "Capsid screening", "Virus–host modeling", "Machine learning"],
      pis: [
        { name: "Lisa Gölz", title: "Dr.", role: "EXP", area: "Systems biology (human and fish model systems)" },
        { name: "Dirk Grimm", title: "Prof. Dr.", role: "DAT", area: "Viral vector-based gene therapy, bioinformatics, AI, omics data analysis, targeted gene perturbation (RTG spokesperson)" },
        { name: "Frederik Graw", title: "Prof. Dr.", role: "MOD", area: "Spatio-temporal data analysis, multi-scale and multi-modal modeling of cellular systems (FAU Erlangen-Nürnberg, hosted at BioQuant)" }
      ],
      positions: [
        {
          role: "EXP", supervisor: "Lisa Gölz & Dirk Grimm", upload: "",
          text: "Screen and validate AAV capsid libraries in hiPSC-derived cardiomyocytes, 3D heart organoids, zebrafish embryos and mouse hearts; establish a new macrophage-containing human heart organoid platform; and couple time-resolved transduction kinetics to single-cell transcriptomics."
        },
        {
          role: "DAT", supervisor: "Dirk Grimm", upload: "",
          text: "Analyze large next-generation-sequencing biodistribution datasets across species plus new time-resolved capsid-library screens and scRNA-seq, using a proprietary AAV construct that reads out both DNA delivery and mRNA transcription; use AI pipelines for rational library design and rank candidate vectors."
        },
        {
          role: "MOD", supervisor: "Frederik Graw", upload: "",
          text: "Build population- and cell-based models of virus–host interactions – viral fitness, competition, multiple tissue compartments, host immunity – and fit them to multi-species data with logic-based and machine-learning methods (e.g. invertible and physics-informed neural networks) to predict tissue-specific capsids."
        }
      ]
    },
    {
      id: "p4",
      code: "P4",
      name: "SubCellPro",
      title: "Spatial organization and heterogeneity at the subcellular level",
      system: "iPSC-derived human neurons · tissue · 3D models",
      hue: "p4",
      summary:
        "Multiplexed imaging now profiles dozens of RNAs and proteins at subcellular resolution, but methods to exploit this spatial richness are lacking. SubCellPro unites experimental spatial omics, computational image analysis and statistical modeling to understand how RNA and protein localization is remodeled across neuronal maturation and aging, and what drives it.",
      keywords: ["Multiplexed imaging", "Subcellular RNA localization", "Image analysis", "Generative models", "Neuroscience"],
      pis: [
        { name: "Sinem K. Saka", title: "Dr.", role: "EXP", area: "Spatial biology, multi-omics, cell biology, DNA nanotechnology" },
        { name: "Denis Schapiro", title: "JProf. Dr.", role: "DAT", area: "Quantitative tissue analysis" },
        { name: "Britta Velten", title: "JProf. Dr.", role: "MOD", area: "Biological data science, multi-modal data integration, spatio-temporal data analysis, machine learning (RTG vice-spokesperson)" }
      ],
      positions: [
        {
          role: "EXP", supervisor: "Sinem K. Saka", upload: "",
          text: "Generate the high-resolution multiplexed imaging datasets that anchor the project – SABER-FISH, Immuno-SABER and Light-Seq – profiling RNA and protein localization across neuronal maturation and perturbations, then validate model predictions in tissue samples and multicellular 3D models."
        },
        {
          role: "DAT", supervisor: "Denis Schapiro", upload: "",
          text: "Benchmark and extend open-source tools (building on MCMICRO) for subcellular feature extraction, segmentation and molecule localization, and develop a “cellular panoramic view” in which each cell is a reference frame for mapping membrane and subcellular markers across a tissue."
        },
        {
          role: "MOD", supervisor: "Britta Velten", upload: "",
          text: "Develop statistical and generative models (building on MOFA, MEFISTO and FISHFactor) that use subcellular distribution patterns to characterize cell heterogeneity and predict localization mechanisms, including principled handling of segmentation uncertainty."
        }
      ]
    },
    {
      id: "p5",
      code: "P5",
      name: "RNAPheno",
      title: "Dynamics of regulatory interactions between coding and non-coding RNAs",
      system: "Mammalian cells · 2D/3D cultures · mouse",
      hue: "p5",
      summary:
        "Non-coding RNAs outnumber coding RNAs, yet few of their regulatory functions are understood. RNAPheno investigates how pseudogenes regulate their parental genes and cellular processes such as intracellular trafficking – from phenotypic high-throughput screens through mechanistic ODE models to AAV-based perturbation in 3D cultures and mice.",
      keywords: ["Pseudogenes & ncRNA", "RNAi / CRISPR screens", "Live-cell imaging", "ODE modeling", "Deep learning"],
      pis: [
        { name: "Vytaute Starkuvienė-Erfle", title: "Dr.", role: "EXP", area: "Molecular mechanisms of intracellular trafficking, functional cell analysis" },
        { name: "Dirk Grimm", title: "Prof. Dr.", role: "DAT", area: "Viral vector-based gene therapy, bioinformatics, AI, omics data analysis, targeted gene perturbation" },
        { name: "Stefan Kallenberger", title: "Dr. Dr.", role: "MOD", area: "Mathematical modeling of cellular systems, multi-omics integration" }
      ],
      positions: [
        {
          role: "EXP", supervisor: "Vytaute Starkuvienė-Erfle", upload: "",
          text: "Validate newly identified pseudogene–parental-gene pairs that regulate intracellular trafficking with CRISPR-Cas9 editing and RNAi, time-resolved single-cell imaging, PETFish and array-based microscopy screening – and later AAV-mediated perturbation in 3D cultures and mice."
        },
        {
          role: "DAT", supervisor: "Dirk Grimm", upload: "",
          text: "Develop bioinformatics tools to design shRNAs and gRNAs for AAV delivery and, with the modeling team, deep-learning pipelines (CNNs, U-Nets) to evaluate live-cell and single-molecule FISH images in 2D and 3D – with FAIR process documentation throughout."
        },
        {
          role: "MOD", supervisor: "Stefan Kallenberger", upload: "",
          text: "Build ODE models of coding/non-coding RNA cross-regulation, estimate parameters by maximum likelihood, discriminate competing mechanistic hypotheses, and explain how pseudogenes shape cell-to-cell variability – with predictions tested experimentally."
        }
      ]
    }
  ],

  spokespersons: [
    { name: "Dirk Grimm", title: "Prof. Dr.", role: "Spokesperson", note: "BioQuant & Center of Infectious Diseases, Heidelberg University" },
    { name: "Britta Velten", title: "JProf. Dr.", role: "Vice-spokesperson", note: "Centre for Organismal Studies, Heidelberg University" },
    { name: "Thomas Höfer", title: "Prof. Dr.", role: "Vice-spokesperson", note: "Division of Theoretical Systems Biology, DKFZ" }
  ],

  requiredDocs: [
    { name: "CV", file: "CV", text: "Curriculum vitae, max. 3 pages, without photograph, date of birth or marital status." },
    { name: "Motivation letter", file: "Motivation", text: "Max. 1 page: why this position, and what you bring to an interdisciplinary triplet." },
    { name: "Degree certificates and transcripts", file: "Transcripts", text: "BSc and MSc (or equivalent); if your MSc is not yet completed, current transcripts and expected date." },
    { name: "References", file: "References", text: "Names and e-mail addresses of two academic referees (or reference letters as PDF)." }
  ]
};
