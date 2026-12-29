---
title: "DCM, spectral DCM, fMRI, fMRI processing and brain atlases"
subtitle: "A history and timeline from 1890 to 2025, with every dated paper checked on Crossref"
author: "Meshaal Alenezi"
date: "2026"
---

# How to read this document

**What it covers.** Four histories that meet whenever a spectral DCM study is run: (1) dynamic causal modelling (DCM) and its resting-state form, spectral DCM (spDCM); (2) functional MRI itself, from blood physiology to the BOLD signal; (3) fMRI processing, meaning the software and the preprocessing and denoising methods; (4) brain atlases and templates, meaning the coordinate spaces and the parcellations that define nodes.

**How it was verified.** Every dated paper in this document carries a DOI that was resolved against Crossref on 27 September 2026, with first author and year checked by script (230 of 233 matched outright; the other 3 are Crossref metadata typos, listed in the verification note at the end). Content claims about a paper come from its abstract (retrieved from Europe PMC the same day), from its full text where noted, or from a primary file such as the SPM source code. The citation list at the end is generated from the Crossref records, so volume and page numbers are Crossref's, not recalled.

**Status tags used in the text.**

| Tag | Meaning |
|---|---|
| (no tag) | Retrieved and checked against the cited source. |
| [UNVERIFIED] | Stated from general knowledge and not checked against a source. Treat as a lead, not a fact. |
| ANALYSIS | The author's inference or synthesis, not a claim made by a source. |
| [W1] ... [L6] | A web page or a file from SPM25, listed under "Non-DOI sources". |

**The spine.** The overall structure is an inference, not something a source states: four strands that each supply one layer of a DCM analysis.

| Strand | Where it sits in a spDCM analysis | Its job |
|---|---|---|
| 1. fMRI physics and physiology | The data. | Explains why a T2*-weighted MR image changes when neurons fire (the BOLD effect), which is what DCM's haemodynamic model has to reproduce. |
| 2. fMRI processing | Between scanner and model. | Turns raw images into clean regional time series: realignment, normalisation to a template, denoising, confound regression. Every choice here changes the cross-spectra spDCM fits. |
| 3. Atlases and templates | Defines the nodes. | Supplies the coordinate space (Talairach, MNI305, ICBM152 variants) and the named regions or parcels from which node coordinates or masks are taken. |
| 4. DCM and spDCM | The model. | A generative model of hidden neuronal coupling plus haemodynamics, inverted by Bayesian methods to give directed (effective) connectivity. spDCM fits the cross-spectral density of resting data rather than the time series. |

One thing the table hides that changes how you use it: the strands are not independent. A template choice in strand 3 (for example MNI152NLin2009cAsym versus the 2009b template of an atlas) is a preprocessing choice in strand 2, and it moves the node, which moves the DCM result in strand 4. Part 6 lists the places where this matters for a new study.

# Part 1. Dynamic causal modelling

## 1.1 Who made DCM

DCM was introduced by **Karl J. Friston, L. Harrison and W. Penny** of the Wellcome Department of Imaging Neuroscience, Institute of Neurology, Queen Square, London, in the paper "Dynamic causal modelling" (Friston et al., 2003). The primary PDF [L6] records: received 18 October 2002, revised 7 March 2003, accepted 2 April 2003; published in *NeuroImage* volume 19, August 2003.

Attributing DCM to one person oversimplifies it (ANALYSIS). It stood on at least five earlier pieces of work, most of them from the same London group, and one crucial piece from California:

| Year | Precursor | What DCM took from it |
|---|---|---|
| 1989 | (Aertsen et al., 1989) | Spike-train correlation analysis whose title already speaks of modulation of "effective connectivity" between neurons. The term predates neuroimaging; Friston 1994 carried it into imaging. |
| 1994 | (Friston, 1994) | Defined functional connectivity (statistical dependence) versus effective connectivity (the influence one neural system exerts over another) for neuroimaging. |
| 1994 | (McIntosh & Gonzalez‐Lima, 1994) | Structural equation modelling (SEM) of imaging data: the dominant effective connectivity method before DCM. |
| 1997 | (Friston et al., 1997) | Psychophysiological interactions: context-dependent coupling, the idea DCM's bilinear term formalises. |
| 1997 | (Büchel & Friston, 1997) | SEM applied to attention to visual motion in 3 subjects. This became DCM's first construct-validity dataset (below). |
| 1998 | (Buxton et al., 1998) | The Balloon model of blood flow, volume and deoxyhaemoglobin (Buxton, Wong, Frank). The core of DCM's haemodynamic forward model. |
| 2000 | (Friston et al., 2000); (Friston & Büchel, 2000) | The Balloon model brought together with Volterra-kernel descriptions of nonlinear BOLD responses; a Volterra formulation of attentional modulation of V2 to V5 coupling. |
| 2002 | (Friston, 2002) | The estimation engine: an EM implementation of a Gauss-Newton search for the posterior of a deterministic dynamical system, demonstrated on the haemodynamic model. This is the ancestor of `spm_nlsi_GN.m` (file header: copyright 2001 onwards [L3]). |

## 1.2 What DCM was first run on

The 2003 paper [L6] validated DCM in three stages, and the "first run" depends on which you count:

1. **Face validity, on simulated data.** Model systems and simulated data across a range of noise and hyperparameter settings, including deliberate violations of the priors. These were the first inversions reported.
2. **Predictive validity, on real data: single word processing.** One subject, 2 T Siemens Magnetom VISION, gradient-echo EPI, TE 40 ms, TR 1.7 s, 64 x 64 x 16 voxels, 1200 volumes at 3 mm isotropic. The subject heard concrete nouns ("dog", "radio", "mountain", "gate") at 10, 15, 30, 60 and 90 words per minute in 34 s epochs. Preprocessing was done in **SPM99**, smoothing 5 mm. Regions were the first eigenvariate of **4 mm radius spheres** at Talairach coordinates A1 (-50, -26, 8), A2 (-64, -18, 2) and Wernicke's area (-56, -48, 6). The point was reproducibility across contiguous sessions.
3. **Construct validity, on real data: attention to visual motion.** The dataset of (Büchel & Friston, 1997), analysed "from the first subject": 2 T Magnetom VISION, TR 3.22 s, 64 x 64 x 32 voxels at 3 mm, four 100-scan sessions of 10-scan blocks (fixation, attention, no attention, stationary dots). Regions V1, V5, superior parietal cortex (18, -57, 66) and inferior frontal gyrus (54, 18, 30) were taken as **8 mm radius spheres**. The aim was to show DCM reached the same conclusion as the earlier SEM and Volterra analyses: attention increases backward, top-down modulation.

The paper's software note states the methods were implemented in **SPM2** [L6]. Ashburner's history of SPM places DCM in the SPM2 period, when SPM "began to enter its Bayesian period of development" (Ashburner, 2012).

The attention to visual motion dataset remained the reference DCM dataset: it is the worked example in the SPM manual's DCM chapter [L4] and was reused in "Dynamic causal modelling revisited" in 2019 (Friston et al., 2019).

What could not be established: whether any internal, unpublished DCM runs predate these. The paper is the earliest public record found.

## 1.3 DCM timeline, 2003 to 2025

| Year | Development | Source |
|---|---|---|
| 2003 | Bilinear deterministic DCM for fMRI: parameters for driving inputs (C), intrinsic coupling (A) and input-dependent modulation (B), inverted by Bayesian estimation. | (Friston et al., 2003) |
| 2003 | Neural mass model for MEG/EEG, the base of later electrophysiological DCMs. | (David & Friston, 2003) |
| 2004 | Bayes factors for comparing DCMs: model comparison becomes the main inferential tool. | (Penny et al., 2004) |
| 2006 | DCM for evoked responses in EEG/MEG. | (David et al., 2006); (Kiebel et al., 2006) |
| 2007 | Variational free energy under the Laplace approximation, the objective DCM maximises. | (Friston et al., 2007) |
| 2007 | Haemodynamic model revised and compared, prompted by Obata et al. 2004. | (Stephan et al., 2007) |
| 2008 | Two-state DCM: excitatory and inhibitory population per region. | (Marreiros et al., 2008) |
| 2008 | Nonlinear DCM: gating of a connection by activity in a third region. | (Stephan et al., 2008) |
| 2008 | DEM, variational treatment of dynamic systems with random fluctuations. | (Friston et al., 2008) |
| 2009 | Random effects Bayesian model selection for groups. | (Stephan et al., 2009) |
| 2009 | DCM for steady-state responses summarised as cross-spectral density, in electrophysiology. This is the conceptual parent of spectral DCM for fMRI. | (Moran et al., 2009) |
| 2009 | Review of causal modelling with fMRI for a general readership. | (Friston, 2009) |
| 2010 | "Ten simple rules for dynamic causal modeling". | (Stephan et al., 2010) |
| 2010 | Model families and Bayesian model averaging within families. | (Penny et al., 2010) |
| 2011 | Stochastic DCM for fMRI with generalised filtering, fluctuations on hidden states. Ashburner notes that until this, DCM assumed all responses were evoked by the design. | (Li et al., 2011); (Ashburner, 2012) |
| 2011 | Network discovery: scoring many sparse models after inverting one full model. | (Friston et al., 2011) |
| 2011 | Post hoc Bayesian model selection, the direct ancestor of Bayesian model reduction. | (Friston & Penny, 2011) |
| 2011 | "A critical review of the biophysical and statistical foundations", by insiders (Daunizeau, David, Stephan). Notes more than thirty methodological articles by then. | (Daunizeau et al., 2011) |
| 2012 | DCM for complex-valued data: cross-spectra, coherence and phase delays. Illustrated on subthalamic and pallidal LFPs. The mathematics of complex cross-spectra that spDCM later applies to BOLD. | (Friston et al., 2012) |
| 2012 | Stochastic DCM compared with deterministic DCM. | (Daunizeau et al., 2012) |
| 2012 | External critique: combinatorial explosion of model space, validity of model selection, model validation. | (Lohmann et al., 2012) |
| 2013 | Large DCMs using functional connectivity to set priors. | (Seghier & Friston, 2013) |
| 2013 | Granger causality and DCM compared, with "distinct and complementary ambitions". | (Friston et al., 2013) |
| 2013 | Ten simple rules written for clinicians. | (Kahan & Foltynie, 2013) |
| 2013 to 2014 | **Spectral DCM for resting-state fMRI** (Section 1.4). | (Friston et al., 2014b) |
| 2014 | Eigenmodes of functional connectivity equal those of symmetric effective connectivity. | (Friston et al., 2014a) |
| 2015 | Construct validation of spDCM against stochastic DCM, on the DMN. | (Razi et al., 2015) |
| 2015 | Physiologically informed DCM: a revised neurovascular and haemodynamic model. | (Havlicek et al., 2015) |
| 2016 | **Parametric empirical Bayes (PEB) and Bayesian model reduction (BMR)** for group DCM: group effects in seconds. First shipped in the SPM12 update r6470, 3 June 2015; absent from SPM12's first release [W6]. | (Friston et al., 2016) |
| 2017 | Regression DCM (rDCM): linear DCM in the frequency domain recast as Bayesian linear regression, for whole-brain networks. | (Frässle et al., 2017) |
| 2017 | Large-scale spDCM with dozens of nodes, using functional connectivity priors. | (Razi et al., 2017) |
| 2019 | DCM revisited: the canonical microcircuit neural mass model replaces the Taylor approximation, again on the attention to motion data. | (Friston et al., 2019) |
| 2019 | Two-part tutorial: first-level DCM for fMRI, then PEB. | (Zeidman et al., 2019a); (Zeidman et al., 2019b) |
| 2020 | Sparse DCM for whole-brain resting-state effective connectivity. | (Prando et al., 2020) |
| 2021 | rDCM on a 7 T motor task, more than 200 regions and 40,000 connections. | (Frässle et al., 2021a) |
| 2021 | TAPAS, an open-source package for translational neuromodeling and computational psychiatry [that it houses rDCM: UNVERIFIED from the abstract]. | (Frässle et al., 2021b) |
| 2023 | Primer on Variational Laplace, "introduced 15 years ago". | (Zeidman et al., 2023) |
| 2024 | Didactic introduction to spDCM, described as "currently the most widely applied DCM variant for resting-state functional MRI". | (Novelli et al., 2024) |
| 2025 | SPM 25 released, with a software paper in the Journal of Open Source Software. The version examined here is 25.01.02, dated 23 January 2025 [L1]. | (Tierney et al., 2025) |

## 1.4 When spectral DCM came about

**Authors.** Karl J. Friston, Joshua Kahan, Bharat Biswal and Adeel Razi, "A DCM for resting state fMRI" (Friston et al., 2014b). Biswal is the author of the 1995 paper that founded resting-state functional connectivity (Biswal et al., 1995), which links the two lineages.

**Dates.**

| Date | Event | Source |
|---|---|---|
| 2009 | Cross-spectral DCM for steady-state electrophysiology. | (Moran et al., 2009) |
| July 2011 online, January 2012 in print | Complex cross-spectra and phase delays in DCM. | (Friston et al., 2012) |
| 2013 | Copyright year in the header of `spm_dcm_fmri_csd.m` in SPM25 (the same file in SPM12's first release says 2008, so header years are not reliable dates). | [L2]; [W6] |
| 15 December 2013 | First publication of the spDCM paper (Europe PMC first publication date; PMID 24345387). | (Friston et al., 2014b) |
| July 2014 | Print issue, *NeuroImage* 94:396-407. | (Friston et al., 2014b) |
| 1 October 2014 | SPM12 released [W1]. | [W1] |
| November 2014 online, February 2015 in print | Construct validation. | (Razi et al., 2015) |

**What it is, in the authors' words.** The 2014 abstract describes a DCM for resting-state time series "based upon observed functional connectivity, as measured by the cross spectra among different brain regions", generated by "a deterministic model" of coupled neuronal fluctuations. It "finds the best effective connectivity among hidden neuronal states that explains the observed functional connectivity among haemodynamic responses" (Friston et al., 2014b). Razi et al. add the distinguishing feature: spDCM parameterises neuronal fluctuations "using scale free (i.e., power law) forms, rendering the stochastic model of neuronal activity deterministic", and in their simulations it was more accurate and more sensitive to group differences than stochastic DCM (Razi et al., 2015). The SPM manual states the default frequencies "range from 1/128 Hz to 0.1 Hz in 32 evenly spaced frequency bins" [L4].

**First real-data application.** The 2014 paper established face validity with simulations and promised construct validity against stochastic DCM and predictive validity in Parkinson's and Huntington's disease (Friston et al., 2014b). The first real-data comparison was Razi et al. 2015, on the default mode network in "real resting state fMRI data (from an open access resource)" (Razi et al., 2015). The SPM manual identifies that resource: one exemplar subject from the 1000 Functional Connectomes project, preprocessed in SPM12, with four 8 mm spheres at **PCC [0 -52 26], mPFC [3 54 -2], LIPC [-50 -63 32], RIPC [48 -69 35]** [L4]. 

**The first release that shipped spDCM: SPM12**, verified 28 September 2026. The SPM12 release notes list "Spectral DCM for resting state fMRI" as "a new method" citing the 2014 paper [W5]. In the official release history [W6], `spm_dcm_fmri_csd.m` is present in SPM12's first public release (r6225, 1 October 2014) and absent from SPM8's final update (r6313, dated 23 January 2015). An SPM12 beta was not inspected, because it is not in that history.

**DMN effective connectivity before and after spDCM.**

| Year | Study | Method | Note |
|---|---|---|---|
| 2014 (online 2013) | (Di & Biswal, 2014) | Deterministic DCM with low-frequency Fourier series (0.01 to 0.08 Hz) as driving inputs. | Model comparison favoured mPFC to PCC, and bilateral inferior parietal to PCC and mPFC. |
| 2015 | (Razi et al., 2015) | spDCM versus stochastic DCM. | First real-data spDCM on the DMN. |
| 2016 | (Sharaev et al., 2016) | spDCM on four DMN nodes. | Calls the lateral nodes "intraparietal cortex", where the SPM manual's LIPC/RIPC labels are usually read as inferior parietal. ANALYSIS: same abbreviation, different anatomical claim; check before citing either as your node definition. |
| 2018 | (Almgren et al., 2018) | Multi-site, longitudinal spDCM of the core DMN. | The main test-retest reliability study for spDCM, the best available guide to how repeatable its estimates are. |
| 2024 | (Novelli et al., 2024) | Didactic account. | Relates spDCM parameters to zero-lag correlations. |

## 1.5 The strongest case against DCM, and the alternatives

A history written from inside one school reads as progress. The strongest case for the other side:

- **Lohmann et al. (2012)** argued that DCM "can be challenged on several grounds": the number of possible models explodes combinatorially, Bayesian model selection among a hand-picked subset does not guarantee the true model is in the set, and model validation is weak (Lohmann et al., 2012). Several of these points are answered procedurally by later tools (network discovery, BMR, PEB), but the core point, that inference is conditional on the model space you chose, is not refuted by them (ANALYSIS).
- **Insider critique.** Daunizeau, David and Stephan reviewed the biophysical and statistical foundations critically in 2011 (Daunizeau et al., 2011).
- **Simulation benchmarks.** Smith et al. (2011) simulated realistic fMRI networks and found "correlation-based approaches can be quite successful", "lag-based approaches perform very poorly", and "accurate estimation of connection directionality is more difficult to achieve" (Smith et al., 2011). DCM was not in their comparison: the full text has a section titled "Not tested: DCM and SEM", giving two reasons (neither can search the full range of network topologies, and established DCM needs input timings that resting data lack); DCM's forward model was used only to generate the simulations (Smith et al., 2011). Do not cite Smith 2011 as a test of DCM.
- **Causal discovery.** Ramsey et al. (2010) set out problems any causal search on fMRI faces (indirect measurement, feedback, multiple subjects, nonlinearity) (Ramsey et al., 2010); Sanchez-Romero et al. (2019) assessed feedforward and feedback estimation methods (Sanchez-Romero et al., 2019).
- **Granger causality.** Granger causality mapping needs no pre-specified model (Roebroeck et al., 2005). Friston et al. (2013) frame GC and DCM as complementary (Friston et al., 2013); Seth, Barrett and Barnett defend GC's use in neuroimaging (Seth et al., 2015).
- **Other whole-brain effective connectivity.** The multivariate Ornstein-Uhlenbeck approach fits covariances with a Lyapunov optimisation (Gilson et al., 2016); rDCM (Frässle et al., 2017) and sparse DCM (Prando et al., 2020) trade biophysical detail for scale.

What would change the conclusion that spDCM is a reasonable choice for a four-node DMN (ANALYSIS): evidence that its group-level estimates are no more reliable than a correlation-based or MOU estimate on the same data. Almgren et al. (2018) is the paper to read for that question.

# Part 2. Functional MRI

## 2.1 From blood flow to BOLD

| Year | Event | Who | Source |
|---|---|---|---|
| 1890 | Regulation of brain blood supply linked to functional activity. | C.S. Roy and C.S. Sherrington | (Roy & Sherrington, 1890) |
| 1936 | Magnetic properties of haemoglobin, oxyhaemoglobin and carbonmonoxyhaemoglobin. The physical basis of BOLD: deoxyhaemoglobin is paramagnetic (the property Ogawa later exploited). | Linus Pauling and Charles Coryell | (Pauling & Coryell, 1936); (Ogawa et al., 1990a) |
| 1946 | Nuclear magnetic resonance demonstrated independently. | F. Bloch; E.M. Purcell, H.C. Torrey, R.V. Pound | (Bloch, 1946); (Purcell et al., 1946) |
| 1971 | NMR relaxation distinguishes tumour from normal tissue. | Raymond Damadian | (Damadian, 1971) |
| 1973 | Image formation by induced local interactions (field gradients): the first MR imaging paper. | P.C. Lauterbur | (Lauterbur, 1973) |
| 1973 | "NMR diffraction in solids", spatial encoding. | P. Mansfield and P.K. Grannell | (Mansfield & Grannell, 1973) |
| 1975 | NMR Fourier zeugmatography, the basis of modern Fourier encoding. | Anil Kumar, Dieter Welti, Richard Ernst | (Kumar et al., 1975) |
| 1977 | Multi-planar image formation using spin echoes: echo-planar imaging (EPI), the sequence nearly all fMRI uses. | P. Mansfield | (Mansfield, 1977) |
| 1982 | T2 of blood depends on haemoglobin oxygenation, quadratically on field strength. | Keith Thulborn et al. | (Thulborn et al., 1982) |
| 1986 | During stimulation, blood flow rises about 29% while oxygen metabolism rises about 5%: the uncoupling that makes BOLD positive. | P.T. Fox and M.E. Raichle | (Fox & Raichle, 1986) |
| 1988 | Nonoxidative glucose consumption during activity. | Fox, Raichle, Mintun, Dence | (Fox et al., 1988) |
| 1990 | **BOLD contrast named and shown** in rodent brain: "blood oxygenation level-dependent (BOLD) contrast". | S. Ogawa, T.M. Lee et al. (Bell Laboratories [affiliation UNVERIFIED]) | (Ogawa et al., 1990a); (Ogawa et al., 1990b); (Ogawa & Lee, 1990) |
| 1991 | First functional MR maps of human task activation, by blood volume with an injected contrast agent: +32% in V1, n = 7. | J.W. Belliveau et al. | (Belliveau et al., 1991) |
| 1991 | EPI time course of cat brain oxygenation changes; EPI review in *Science*. | Robert Turner et al.; Michael K. Stehling, Turner, Mansfield | (Turner et al., 1991); (Stehling et al., 1991) |
| May 1991 | The first human BOLD experiment at MGH, reconstructed by its lead author. | K.K. Kwong | (Kwong, 2012) |
| June 1992 | Human BOLD (gradient echo) and flow (inversion recovery) maps during visual and motor stimulation. | K.K. Kwong et al. | (Kwong et al., 1992) |
| June 1992 | Gradient-echo EPI signal increase of 4.3% during task activation. | Peter Bandettini et al. | (Bandettini et al., 1992) |
| July 1992 | 5 to 20% signal increase in human V1 at 4 T. | S. Ogawa et al. | (Ogawa et al., 1992) |
| 2003 | Nobel Prize in Physiology or Medicine to Paul C. Lauterbur and Sir Peter Mansfield "for their discoveries concerning magnetic resonance imaging". | | [W2] |

The priority dispute over who invented MRI, and Damadian's exclusion from the 2003 prize, is well known [UNVERIFIED]; only these were verified here: the 1971 paper and the prize citation. First-person accounts of the 1990 to 1992 period are collected in the 2012 *NeuroImage* special issue "Twenty years of functional MRI: the science and the stories", 103 papers with "overlapping, complementary, yet sometimes contradictory accounts" (Bandettini, 2012), including Ogawa's own (Ogawa, 2012).

## 2.2 Resting state and the default mode network

| Year | Event | Source |
|---|---|---|
| 1995 | 512 EPI images every 250 ms at rest: low-frequency (below 0.1 Hz) fluctuations correlate across motor cortex. The founding resting-state functional connectivity paper. | (Biswal et al., 1995) |
| 1997 | Reanalysis of nine PET studies: consistent task-induced decreases in posterior cingulate/precuneus, inferior parietal and medial frontal cortex. | (Shulman et al., 1997) |
| 1998 | Independent component analysis of fMRI. | (Mckeown et al., 1998) |
| 2001 | "A default mode of brain function": a baseline defined by the uniform oxygen extraction fraction at rest. | (Raichle et al., 2001) |
| 2001 | Simultaneous recording in monkey: local field potentials, not spiking, best predict the BOLD response. | (Logothetis et al., 2001) |
| 2003 | Resting-state network analysis of the default mode hypothesis (PCC and ventral ACC seeds). | (Greicius et al., 2003) |
| 2005 | Intrinsically anticorrelated task-positive and task-negative networks. | (Fox et al., 2005) |
| 2005 to 2006 | ICA-based resting-state networks consistent across subjects. | (Beckmann et al., 2005); (Damoiseaux et al., 2006) |
| 2004 and 2007 | Regional homogeneity (ReHo) and amplitude of low-frequency fluctuation (ALFF), from Yufeng Zang and colleagues. | (Zang et al., 2004); (Zang et al., 2007) |
| 2008 | "The brain's default network" review. | (Buckner et al., 2008) |
| 2009 | Resting networks correspond to task activation networks. | (Smith et al., 2009) |
| 2010 | 1000 Functional Connectomes Project, pooled open resting data (the source of the spDCM example subject). | (Biswal et al., 2010) |
| 2010 | Time-frequency dynamics of resting connectivity; dynamic FC. | (Chang & Glover, 2010); (Hutchison et al., 2013) |

## 2.3 Faster acquisition and big open data

| Year | Event | Source |
|---|---|---|
| 1999 | SENSE parallel imaging. | (Pruessmann et al., 1999) |
| 2001 | Simultaneous multi-slice excitation separated by coil arrays. | (Larkman et al., 2001) |
| 2002 | GRAPPA parallel imaging. | (Griswold et al., 2002) |
| 2010 | Multiplexed and multiband EPI for sub-second whole-brain fMRI. | (Feinberg et al., 2010); (Moeller et al., 2010) |
| 2012 | Blipped-CAIPI simultaneous multi-slice EPI. | (Setsompop et al., 2012) |
| 2013 | WU-Minn Human Connectome Project overview. | (Van Essen et al., 2013) |
| 2013 | OpenfMRI. | (Poldrack et al., 2013) |
| 2016 | **UCLA Consortium for Neuropsychiatric Phenomics dataset (ds000030)**: 130 healthy, 50 schizophrenia, 49 bipolar, 43 ADHD; task, resting, structural and diffusion MRI; shared on OpenfMRI in BIDS. | (Poldrack et al., 2016) |
| 2017 | Preprocessed CNP release: 265 participants, native, MNI and surface spaces with confound regressors. | (Gorgolewski et al., 2017) |
| 2021 | OpenNeuro, the successor archive (more than 600 datasets at the time). | (Markiewicz et al., 2021) |

## 2.4 Reliability reckonings

| Year | Event | Source |
|---|---|---|
| 2016 | "Cluster failure": 3 million random group analyses; parametric clusterwise inference in SPM, FSL and AFNI invalid at nominal 5%. | (Eklund et al., 2016) |
| 2017 | "Scanning the horizon": transparency and reproducibility. | (Poldrack et al., 2017) |
| 2020 | 70 teams, one dataset, 9 hypotheses: no two workflows identical, sizeable variation in results. | (Botvinik-Nezer et al., 2020) |
| 2022 | Brain-wide association studies need thousands of individuals; median study size about 25. | (Marek et al., 2022) |

# Part 3. fMRI processing

## 3.1 SPM, version by version

SPM (statistical parametric mapping) is the software in which DCM is distributed. Ashburner's history (Ashburner, 2012) and the SPM software page [W1] give:

| Version | Date | What changed | Source |
|---|---|---|---|
| SPM91 ("SPMclassic") | around 1991 | Written by Karl Friston in MATLAB at the MRC Cyclotron Unit, Hammersmith Hospital, for PET; 33,500 lines. | (Ashburner, 2012); (Friston et al., 1991) |
| SPM94 | 1994 | Complete rewrite, 33,500 lines reduced to 5,700; the GLM paper appeared the same year. | (Ashburner, 2012); (Friston et al., 1994) |
| SPM95 | 1995 | First fMRI-specific developments; slice-wise nonlinear normalisation. | (Ashburner, 2012); (Friston et al., 1995b); (Worsley & Friston, 1995); (Friston et al., 1995a) |
| SPM96 | 1996 | Group moves to 12 Queen Square; fully 3D nonlinear normalisation; fMRI framework revisited. | (Ashburner, 2012); (Friston et al., 1996) |
| SPM99 | January 2000 | Voxel-wise GLM for fMRI continues; Linux and Windows support. The version used to preprocess DCM's first real dataset. | [W1]; (Ashburner, 2012); [L6] |
| SPM2 | 2003 | "The beginning of the end of the frequentist era": Bayesian methods, **DCM**, a DICOM converter. | [W1]; (Ashburner, 2012) |
| SPM5 | December 2005 | Batch interface, typeset manual, EEG/MEG focus; unified segmentation from this era. | [W1]; (Ashburner, 2012); (Ashburner & Friston, 2005) |
| SPM8 | April 2009 | Spatial priors for Bayesian fMRI extended to fully 3D. | [W1]; (Ashburner, 2012) |
| SPM12 | 1 October 2014 (last updated 13 January 2020) | Spectral DCM is in its first release (r6225); PEB and BMR arrive in update r6470, June 2015 (see 1.4). | [W1]; [W5]; [W6] |
| SPM25 | 2025 (25.01.02, 23 January 2025) | Current; open-source development model, JOSS paper. | (Tierney et al., 2025); [L1] |

## 3.2 Processing and denoising timeline

| Year | Method or tool | Source |
|---|---|---|
| 1995 | Field-map correction of EPI geometric distortion. | (Jezzard & Balaban, 1995) |
| 1996 | AFNI (Robert Cox). | (Cox, 1996); (Cox, 2012) |
| 1996 | Movement-related effects in fMRI time series. | (Friston et al., 1996) |
| 1996 | Linear systems analysis of the BOLD response. | (Boynton et al., 1996) |
| 1996 to 1998 | Event-related fMRI. | (Buckner et al., 1996); (Josephs et al., 1997); (Friston et al., 1998) |
| 1999 | Cortical surface reconstruction, the core of FreeSurfer. | (Dale et al., 1999); (Fischl, 2012) |
| 1999 | Deconvolution of the haemodynamic impulse response. | (Glover, 1999) |
| 2000 | **RETROICOR**: Fourier regressors from cardiac and respiratory phase. | (Glover et al., 2000) |
| 2001 to 2002 | FLIRT and MCFLIRT registration and motion correction (FSL). | (Jenkinson & Smith, 2001); (Jenkinson et al., 2002) |
| 2001 | Temporal autocorrelation (prewhitening) in FSL. | (Woolrich et al., 2001) |
| 2002 | fmristat general statistical analysis. | (Worsley et al., 2002) |
| 2003 | Susceptibility distortion correction from reversed phase-encode pairs (topup). | (Andersson et al., 2003) |
| 2004 | FSL described as a package. | (Smith et al., 2004); (Jenkinson et al., 2012) |
| 2005 | Unified segmentation. | (Ashburner & Friston, 2005) |
| 2006 | Respiration volume per time regressors. | (Birn et al., 2006) |
| 2007 | **CompCor**: principal components from white matter and CSF as nuisance regressors. | (Behzadi et al., 2007) |
| 2007 | DARTEL diffeomorphic registration. | (Ashburner, 2007) |
| 2008 | Symmetric normalisation (SyN), the basis of ANTs registration. | (Avants et al., 2008) |
| 2009 | Boundary-based registration of EPI to anatomy. | (Greve & Fischl, 2009) |
| 2009 | Global signal regression and anticorrelations. | (Murphy et al., 2009) |
| 2010 | DPARSF resting-state pipeline built on SPM and REST (Yan et al.). | (Yan, 2010) |
| 2011 | Nipype, Python workflow framework. | (Gorgolewski et al., 2011) |
| 2011 | Slice-timing effects and correction. | (Sladky et al., 2011) |
| 2012 | **The head-motion crisis**: motion produces "systematic but spurious correlation structures". | (Power et al., 2012); (Van Dijk et al., 2012); (Satterthwaite et al., 2012) |
| 2012 | Multi-echo ICA to separate BOLD from non-BOLD. | (Kundu et al., 2012) |
| 2012 | CONN toolbox. | (Whitfield-Gabrieli & Nieto-Castanon, 2012) |
| 2013 | HCP minimal preprocessing pipelines. | (Glasser et al., 2013) |
| 2013 | 36-parameter confound model. | (Satterthwaite et al., 2013) |
| 2014 | Scrubbing and motion artefact methods; ICA-FIX. | (Power et al., 2014); (Salimi-Khorshidi et al., 2014); (Griffanti et al., 2014) |
| 2014 | Nilearn (machine learning for neuroimaging with scikit-learn). | (Abraham et al., 2014) |
| 2014 | MSM surface registration. | (Robinson et al., 2014) |
| 2015 | ICA-AROMA automatic motion component removal. | (Pruim et al., 2015) |
| 2016 | BIDS data standard. | (Gorgolewski et al., 2016) |
| 2017 | PhysIO toolbox (TAPAS): RETROICOR, RVT, heart rate variability. | (Kasper et al., 2017) |
| 2017 to 2018 | Benchmarks of 14 confound regression strategies in 393 youths; further evaluation. | (Ciric et al., 2017); (Parkes et al., 2018) |
| 2019 (online December 2018) | **fMRIPrep**, analysis-agnostic robust preprocessing. | (Esteban et al., 2019) |
| 2022 | TemplateFlow registry of templates and atlases. | (Ciric et al., 2022) |

# Part 4. Atlases and templates

Two kinds of object are routinely called "atlas" (ANALYSIS, following (Evans et al., 2012): a **template** (a reference brain that defines a coordinate space, such as MNI152) and a **parcellation or label atlas** (named regions drawn in some template's space, such as AAL). A coordinate only means something relative to the template it was defined in.

## 4.1 Histological and stereotactic foundations

| Year | Atlas | Makers | Basis | Source |
|---|---|---|---|---|
| 1909 | Brodmann areas | Korbinian Brodmann | Cytoarchitecture of one hemisphere per species [basis detail UNVERIFIED] | English translation (Brodmann & Garey, 1999) |
| 1925 | Cytoarchitecture of the adult cortex | Constantin von Economo and Georg Koskinas | Cytoarchitecture | English translation (von Economo et al., 2009) |
| 1988 | Co-planar stereotaxic atlas of the human brain | Jean Talairach and Pierre Tournoux | One post-mortem brain, defining the AC-PC coordinate system [single-brain detail UNVERIFIED] | Cited in (Ashburner, 2012); digitised by (Lancaster et al., 2000) |
| 1997 to 2000 | Talairach Daemon: automated labels from the 1988 atlas | Jack Lancaster et al. | Digitised 1988 atlas | (Lancaster et al., 2000) |

## 4.2 MRI templates: the coordinate spaces

| Year | Template | Makers | Construction | Source |
|---|---|---|---|---|
| 1993 | MNI305 | A.C. Evans et al., Montreal Neurological Institute | Average of 305 T1-weighted scans registered to Talairach space | (Evans et al., 1993); (Collins et al., 1994); [W3] |
| 1995 to 2001 | ICBM probabilistic atlas and reference system; ICBM152 linear | John C. Mazziotta et al. (ICBM consortium, begun 1992) | Unbiased average of 152 T1 scans | (Mazziotta et al., 1995); (Mazziotta et al., 2001); [W3] |
| 1998 | Colin27 | Colin Holmes et al. | 27 scans of one individual, registered and averaged | (Holmes et al., 1998); [W3] |
| 2006 | Symmetric atlasing | Grabner et al. | Symmetric model-based templates | (Grabner et al., 2006) |
| 2009 to 2011 | MNI ICBM 2009 nonlinear (a, b, c; symmetric and asymmetric), plus paediatric templates | Vladimir Fonov et al. | Unbiased nonlinear averages | (Fonov et al., 2009); (Fonov et al., 2011); [W3] |
| 2005 | PALS-B12 surface atlas | David Van Essen | 12 adults, surface-based | (Van Essen, 2005) |
| 2012 | fs_LR hemisphere-symmetric surface (Conte69) | Van Essen et al. | Hybrid of FreeSurfer fsaverage | (Van Essen et al., 2012) |

The Talairach and MNI spaces disagree: Brett et al. set out the localisation problem (Brett et al., 2002), and Lancaster et al. found MNI (ICBM-152) brains "consistently larger, oriented more nose down", with disparity above 1 cm in some anterior areas (Lancaster et al., 2007).

## 4.3 Anatomical label atlases

| Year | Atlas | Makers | Basis | Size | Source |
|---|---|---|---|---|---|
| 2002 | AAL | N. Tzourio-Mazoyer et al. | Manual parcellation of the MNI single-subject high-resolution brain (the Colin27 subject [equivalence UNVERIFIED]) | 90 volumes (45 per hemisphere) in the abstract | (Tzourio-Mazoyer et al., 2002) |
| 2015 | AAL2 | Edmund T. Rolls, Marc Joliot, Nathalie Tzourio-Mazoyer | New orbitofrontal parcellation | | (Rolls et al., 2015) |
| 2020 | AAL3 | Rolls et al. | 26 new areas incl. 15 thalamic parts, nucleus accumbens, substantia nigra, VTA, red nucleus, locus coeruleus, raphe | | (Rolls et al., 2020) |
| 2004 | FreeSurfer automatic cortical labelling | B. Fischl | Probabilistic labelling on the surface | | (Fischl, 2004) |
| 2005 to 2007 | Harvard-Oxford cortical and subcortical (FSL) | Harvard Center for Morphometric Analysis | 21 male and 16 female adults, segmented, affine to MNI152, combined into probability maps | | [W4]; (Makris et al., 2006); (Frazier et al., 2005); (Desikan et al., 2006); (Goldstein et al., 2007) |
| 2005 | SPM Anatomy toolbox (probabilistic cytoarchitectonic maps) | Simon Eickhoff et al. | Post-mortem cytoarchitecture | | (Eickhoff et al., 2005) |
| 2006 | Desikan-Killiany | Rahul Desikan et al. | 40 scans, gyral | 34 ROIs per hemisphere | (Desikan et al., 2006) |
| 2010 | Destrieux | Christophe Destrieux et al. | Sulco-gyral, standard nomenclature | | (Destrieux et al., 2010) |
| 2012 | DKT (Mindboggle-101) | Arno Klein and Jason Tourville | 101 manually labelled brains | | (Klein & Tourville, 2012) |
| 2012 | Neuromorphometrics labels (shipped in SPM) | Neuromorphometrics; MICCAI 2012 multi-atlas challenge | Maximum-probability labels from OASIS scans, CC BY-NC | | [L5] |
| 2012 | Allen Human Brain Atlas | Michael Hawrylycz et al. | Transcriptome of about 900 subdivisions in two brains | | (Hawrylycz et al., 2012) |
| 2016 | Allen cellular-resolution reference atlas | Song-Lin Ding et al. | One adult female brain, MRI plus histology | 862 structures | (Ding et al., 2016) |
| 2013 | BigBrain | Katrin Amunts et al. | 7,404 histological sections at 20 micrometres | | (Amunts et al., 2013) |
| 2020 | Julich-Brain | Amunts, Mohlberg, Bludau, Zilles | Probabilistic cytoarchitectonic maps of cortex and nuclei | | (Amunts et al., 2020) |

## 4.4 Subcortical, cerebellar and brainstem atlases

| Year | Atlas | Makers | Basis | Source |
|---|---|---|---|---|
| 2006 | SUIT cerebellum and brainstem template | Jörn Diedrichsen | 20 young adults, cross-validated on 16 | (Diedrichsen, 2006) |
| 2009 | Probabilistic cerebellar lobules in MNI152 | Diedrichsen et al. | 20 participants | (Diedrichsen et al., 2009) |
| 2010 | Mean 3D thalamus atlas | Axel Krauth et al. | Multiple histological datasets; widely distributed as the "Morel" thalamus [naming UNVERIFIED] | (Krauth et al., 2010) |
| 2011 | Cerebellum by intrinsic connectivity | Randy Buckner et al. | 1,000 subjects | (Buckner et al., 2011) |
| 2012 | Striatum by intrinsic connectivity | Eun Young Choi et al. | 1,000 subjects | (Choi et al., 2012) |
| 2015 | Brainstem nuclei template (basis of the Brainstem Navigator) | Marta Bianciardi et al. | 7 T multi-contrast EPI | (Bianciardi et al., 2015) |
| 2018 | CIT168 subcortical nuclei | Wolfgang Pauli, Amanda Nili, J. Michael Tyszka | 168 adults aged 22 to 35 | (Pauli et al., 2018) |
| 2018 | DISTAL deep brain stimulation atlas | Siobhan Ewert et al. | Template segmentation, histology, connectivity | (Ewert et al., 2018) |
| 2018 | Thalamic nuclei (FreeSurfer) | Juan Eugenio Iglesias et al. | 26 nuclei from 12 thalami of 6 autopsy samples | (Iglesias et al., 2018) |
| 2020 | Melbourne Subcortex Atlas | Ye Tian et al. | fMRI gradients, 4 scales, 27 new bilateral regions at the finest | (Tian et al., 2020) |

## 4.5 Functional and multimodal parcellations

| Year | Parcellation | Makers | Basis | Size | Source |
|---|---|---|---|---|---|
| 2002 | BrainMap database | Peter Fox and Jack Lancaster | Coordinate meta-analysis | | (Fox & Lancaster, 2002) |
| 2009 | Resting networks matched to task networks | Stephen Smith et al. | ICA | | (Smith et al., 2009) |
| 2010 | Dosenbach ROIs | Nico Dosenbach et al. | fcMRI, maturity prediction | | (Dosenbach et al., 2010) |
| 2011 | Yeo networks | B.T. Thomas Yeo et al. | 1,000 subjects, surface clustering | 7 and 17 networks [counts UNVERIFIED from abstract] | (Thomas Yeo et al., 2011) |
| 2011 | Power ROIs | Jonathan Power et al. | Resting-state graphs | 264 areas | (Power et al., 2011) |
| 2011 | Neurosynth | Tal Yarkoni et al. | Automated meta-analysis | | (Yarkoni et al., 2011) |
| 2012 | Craddock | R. Cameron Craddock et al. | Spatially constrained spectral clustering | | (Craddock et al., 2012) |
| 2013 | Shen | X. Shen et al. | Groupwise graph parcellation, 79 volunteers | 100, 200, 300 | (Shen et al., 2013) |
| 2016 | Gordon | Evan Gordon et al. | RSFC boundary mapping | 333 parcels | (Gordon et al., 2016); (Seitzman et al., 2020) |
| 2016 | **HCP-MMP1.0** (Glasser) | Matthew Glasser et al. | Multimodal MRI, 210 adults | 180 areas per hemisphere, 97 new | (Glasser et al., 2016) |
| 2016 | Brainnetome | Lingzhong Fan et al. (Institute of Automation, Chinese Academy of Sciences [affiliation UNVERIFIED]) | Connectivity-based | 210 cortical + 36 subcortical | (Fan et al., 2016) |
| 2018 | Schaefer | Alexander Schaefer et al. | Gradient-weighted Markov random field, 1,489 participants | multiresolution (100 to 1,000 [UNVERIFIED from abstract]) | (Schaefer et al., 2018) |
| 2019 | Individual-specific networks (MS-HBM) | Ru Kong et al. | Hierarchical Bayesian | | (Kong et al., 2019) |
| 2020 | Seitzman | Benjamin Seitzman et al. | Power 264 extended to subcortex and cerebellum | | (Seitzman et al., 2020) |
| 2020 | DiFuMo | Kamalaker Dadi et al. | Dictionary learning on 2.4 TB of fMRI | 64 to 1,024 modes | (Dadi et al., 2020) |

Reviews that compare these: the atlas concordance problem (Bohland et al., 2009); imaging-based parcellations (Eickhoff et al., 2018); a systematic comparison of cortical parcellation methods (Arslan et al., 2018); templates and atlases (Evans et al., 2012).

# Part 5. Master timeline

All four strands in one chronology. Tags: [P] physics and physiology, [F] fMRI, [S] software and processing, [A] atlas or template, [D] DCM.

| Year | Tag | Event |
|---|---|---|
| 1890 | P | Roy and Sherrington link brain blood supply to function (Roy & Sherrington, 1890) |
| 1909 | A | Brodmann's cytoarchitectonic areas (Brodmann & Garey, 1999) |
| 1925 | A | von Economo and Koskinas cytoarchitecture (von Economo et al., 2009) |
| 1936 | P | Pauling and Coryell, magnetic properties of haemoglobin (Pauling & Coryell, 1936) |
| 1946 | P | NMR: Bloch; Purcell, Torrey, Pound (Bloch, 1946); (Purcell et al., 1946) |
| 1971 | P | Damadian, NMR tumour detection (Damadian, 1971) |
| 1973 | P | Lauterbur, first MR image; Mansfield and Grannell, spatial encoding (Lauterbur, 1973); (Mansfield & Grannell, 1973) |
| 1975 | P | Kumar, Welti, Ernst, Fourier imaging (Kumar et al., 1975) |
| 1977 | P | Mansfield, echo-planar imaging (Mansfield, 1977) |
| 1982 | P | Thulborn, blood T2 depends on oxygenation (Thulborn et al., 1982) |
| 1986 | P | Fox and Raichle, flow and metabolism uncouple (Fox & Raichle, 1986) |
| 1988 | A | Talairach and Tournoux co-planar atlas (via (Ashburner, 2012) |
| 1989 | D | Aertsen et al., neuronal correlation dynamics (Aertsen et al., 1989) |
| 1990 | F | Ogawa names BOLD contrast (Ogawa et al., 1990a) |
| ~1991 | S | SPM91 written by Friston for PET (Ashburner, 2012) |
| 1991 | F | Belliveau, first functional MR maps (contrast agent) (Belliveau et al., 1991) |
| May 1991 | F | First human BOLD experiment at MGH (Kwong, 2012) |
| 1992 | F | Human BOLD papers: Kwong, Bandettini, Ogawa (Kwong et al., 1992); (Bandettini et al., 1992); (Ogawa et al., 1992) |
| 1992 | A | ICBM programme begins (Mazziotta et al., 2001) |
| 1993 | A | MNI305 template (Evans et al., 1993) |
| 1994 | D | Functional versus effective connectivity; SEM (Friston, 1994); (McIntosh & Gonzalez‐Lima, 1994) |
| 1994 | S | SPM94 and the GLM (Friston et al., 1994) |
| 1995 | F | Biswal, resting-state functional connectivity (Biswal et al., 1995) |
| 1995 | S | SPM95, first fMRI-specific SPM (Ashburner, 2012) |
| 1996 | S | AFNI (Cox, 1996); SPM96 |
| 1997 | D | PPI (Friston et al., 1997); SEM of attention to motion (Büchel & Friston, 1997) |
| 1997 | F | Task-induced deactivations (Shulman) (Shulman et al., 1997) |
| 1998 | D | Balloon model (Buxton et al., 1998) |
| 1998 | A | Colin27 (Holmes et al., 1998) |
| 1999 | S | FreeSurfer surface reconstruction (Dale et al., 1999) |
| Jan 2000 | S | SPM99 [W1] |
| 2000 | S | RETROICOR (Glover et al., 2000) |
| 2000 | D | Balloon model plus Volterra kernels (Friston et al., 2000) |
| 2001 | F | Default mode of brain function (Raichle et al., 2001); LFP basis of BOLD (Logothetis et al., 2001) |
| 2001 | A | ICBM152 reference system (Mazziotta et al., 2001) |
| 2002 | A | AAL (Tzourio-Mazoyer et al., 2002); Talairach/MNI problem (Brett et al., 2002) |
| 2002 | D | Bayesian estimation of dynamical systems (Friston, 2002) |
| 2003 | D | **DCM introduced**, implemented in SPM2 (Friston et al., 2003) |
| 2003 | F | DMN functional connectivity (Greicius et al., 2003) |
| 2003 | S | SPM2 [W1] |
| 2004 | D | Comparing DCMs (Penny et al., 2004) |
| 2004 | S | FSL (Smith et al., 2004) |
| Dec 2005 | S | SPM5 [W1]; unified segmentation (Ashburner & Friston, 2005) |
| 2006 | D | DCM for EEG/MEG (David et al., 2006) |
| 2006 | A | Desikan-Killiany (Desikan et al., 2006); SUIT (Diedrichsen, 2006) |
| 2007 | S | CompCor (Behzadi et al., 2007) |
| 2008 | D | Two-state and nonlinear DCM (Marreiros et al., 2008); (Stephan et al., 2008) |
| 2009 | D | Group random-effects BMS (Stephan et al., 2009); cross-spectral DCM for electrophysiology (Moran et al., 2009) |
| Apr 2009 | S | SPM8 [W1] |
| 2009 | A | ICBM 2009 nonlinear templates (Fonov et al., 2009) |
| 2010 | F | 1000 Functional Connectomes (Biswal et al., 2010) |
| 2010 | A | Destrieux (Destrieux et al., 2010); Krauth thalamus (Krauth et al., 2010) |
| 2011 | D | Stochastic DCM (Li et al., 2011); network discovery (Friston et al., 2011) |
| 2011 | A | Yeo networks (Thomas Yeo et al., 2011); Power 264 (Power et al., 2011) |
| 2012 | D | Complex cross-spectral DCM (Friston et al., 2012); critique (Lohmann et al., 2012) |
| 2012 | S | Motion artefact crisis (Power et al., 2012) |
| 2013 | A | BigBrain (Amunts et al., 2013); Shen (Shen et al., 2013) |
| Dec 2013 | D | **Spectral DCM published online** (Friston et al., 2014b) |
| Oct 2014 | S | SPM12 [W1] |
| 2015 | D | spDCM construct validation on the DMN (Razi et al., 2015) |
| 2015 | S | ICA-AROMA (Pruim et al., 2015) |
| 2015 | A | Bianciardi brainstem template (Bianciardi et al., 2015) |
| 2016 | D | PEB and BMR (Friston et al., 2016) |
| 2016 | F | ds000030 released (Poldrack et al., 2016); cluster failure (Eklund et al., 2016) |
| 2016 | S | BIDS (Gorgolewski et al., 2016) |
| 2016 | A | HCP-MMP (Glasser et al., 2016); Brainnetome (Fan et al., 2016); Gordon (Gordon et al., 2016) |
| 2017 | D | rDCM (Frässle et al., 2017); large-scale spDCM (Razi et al., 2017) |
| 2017 | S | PhysIO (Kasper et al., 2017) |
| 2018 | D | spDCM test-retest reliability (Almgren et al., 2018) |
| 2018 | A | Schaefer (Schaefer et al., 2018); CIT168 (Pauli et al., 2018) |
| 2019 | S | fMRIPrep (Esteban et al., 2019) |
| 2019 | D | DCM revisited; tutorial (Friston et al., 2019); (Zeidman et al., 2019a) |
| 2020 | A | AAL3 (Rolls et al., 2020); Julich-Brain (Amunts et al., 2020); Melbourne subcortex (Tian et al., 2020) |
| 2020 | D | Sparse DCM (Prando et al., 2020) |
| 2021 | D | TAPAS (Frässle et al., 2021b) |
| 2022 | S | TemplateFlow (Ciric et al., 2022) |
| 2024 | D | Didactic spDCM (Novelli et al., 2024) |
| 2025 | S | SPM25 (Tierney et al., 2025) |

# Part 6. What the history means for a new study

Everything in this part is ANALYSIS: inferences from the history above, not claims made by the sources.

1. **The 8 mm sphere is a convention, not a tested optimum.** The first DCM paper used 4 mm spheres for the auditory data and 8 mm spheres for the attention data [L6]; the SPM spectral DCM chapter uses 8 mm [L4]. No source checked here shows that 8 mm suits a small nucleus.
2. **The default mode coordinates in the SPM manual come from one person's scan.** They belong to one 1000 Functional Connectomes subject preprocessed in SPM12 [L4]. They are in SPM's MNI space, not in fMRIPrep's MNI152NLin2009cAsym. A study that uses them with other preprocessing should say so.
3. **Do not mix Talairach and MNI coordinates.** The first DCM paper reported Talairach coordinates [L6]. The difference from MNI can exceed 1 cm in some anterior areas (Lancaster et al., 2007).
4. **Evidence on the repeatability of spectral DCM is thin.** The studies found here are simulations (Friston et al., 2014b), one comparison in one person's default mode network (Razi et al., 2015), and one multi-site test-retest study (Almgren et al., 2018). Test any group difference on people left out of the model, and against shuffled labels.
5. **The main denoising evidence came after DCM.** Head movement was shown to distort connectivity in 2012 (Power et al., 2012), and cleaning methods were compared in 2017 (Ciric et al., 2017), both after DCM was designed. Report the cleaning model as part of the analysis.
6. **Atlases differ in licence as well as in borders.** For example, the Neuromorphometrics labels supplied with SPM are for non-commercial use [L5]. Check the terms before sharing masks or coordinates.
7. **Small groups give exploratory results.** Marek and colleagues argue that brain-wide association studies need thousands of people (Marek et al., 2022).

# Limits

**Settled on 28 September 2026:** the first SPM release to ship spDCM (SPM12, section 1.4) and whether Smith 2011 included DCM (it did not, section 1.5).

**Could not be verified.** Talairach 1967 (not included in the tables for that reason); Brodmann's single-hemisphere method detail; Talairach 1988 single-brain detail; the Yeo 7/17 and Schaefer 100 to 1,000 counts (widely stated, but absent from the abstracts retrieved); Ogawa's and Fan's affiliations; the Morel naming of the Krauth atlas; the MRI priority dispute; whether any DCM runs predate the 2003 paper (Europe PMC and OpenAlex show no earlier neuroimaging DCM publication; unpublished runs cannot be checked).

**Objections, and the answers.**

- "The 'first run' of DCM is ambiguous." Agreed. Section 1.2 separates simulations, the first real dataset (auditory, SPM99-preprocessed) and the construct-validity dataset (attention to motion).
- "This is a London-centred history." Partly true, because DCM and SPM were developed there. The document includes the Californian Balloon model, Montreal templates, Julich cytoarchitecture, TAPAS and rDCM, Zang and colleagues' ReHo and ALFF, DPARSF and the Brainnetome, and external critics. A history of effective connectivity written from the causal-discovery tradition (Ramsey, Glymour, Sanchez-Romero) would put DCM in a smaller place than this one does.
- "Abstract-level verification is shallow." True for content claims: an abstract confirms what a paper claims, not that the claim holds. The 2003 DCM paper was read in full; for the rest, treat descriptions as "the paper reports", not "it is true that".

# Non-DOI sources

- **[W1]** SPM software page, Wellcome Centre for Human Neuroimaging, <https://www.fil.ion.ucl.ac.uk/spm/software/>, retrieved 27 September 2026. Release dates for SPM99, SPM2, SPM5, SPM8, SPM12.
- **[W2]** The Nobel Prize in Physiology or Medicine 2003, summary page, <https://www.nobelprize.org/prizes/medicine/2003/summary/>, page source retrieved 27 September 2026.
- **[W3]** MNI NIST atlases page, <https://nist.mni.mcgill.ca/atlases/>, retrieved 27 September 2026.
- **[W5]** SPM12 Release Notes, <https://www.fil.ion.ucl.ac.uk/spm/software/spm12/SPM12_Release_Notes.pdf>, retrieved 28 September 2026 (section 5.7.3, spectral DCM).
- **[W6]** Official SPM release history on GitHub: <https://github.com/spm/spm8> (final update r6313) and <https://github.com/spm/spm12> (r6225, 1 October 2014; r6470, 3 June 2015), file trees inspected 28 September 2026.
- **[W4]** FSL documentation, standard templates and atlases, <https://fsl.fmrib.ox.ac.uk/fsl/docs/other/datasets.html>, retrieved 27 September 2026.
- **[L1]** SPM25 file `Contents.m`: "Version 25.01.02 (SPM25) 23-Jan-2025".
- **[L2]** SPM25 file `spm_dcm_fmri_csd.m` header: "Karl Friston", "Copyright (C) 2013-2022".
- **[L3]** Headers of the SPM25 files `spm_dcm_estimate.m` (2002-2022), `spm_fx_fmri.m` (2002-2022, Friston and Stephan), `spm_gx_fmri.m` (2008-2022), `spm_nlsi_GN.m` (2001-2022), `spm_dcm_peb.m` and `spm_dcm_bmr.m` (2015-2022).
- **[L4]** SPM manual, DCM chapters: <https://www.fil.ion.ucl.ac.uk/spm/docs/manual/dcm/dcm/> (attention to visual motion) and <https://www.fil.ion.ucl.ac.uk/spm/docs/manual/dcm_rs/dcm_rs/> (spectral DCM: frequency bins, the 1000 Functional Connectomes example and its coordinates).
- **[L5]** SPM25 file `tpm/labels_Neuromorphometrics.xml` header: labels from the MICCAI 2012 Grand Challenge on Multi-Atlas Labeling, OASIS scans, CC BY-NC.
- **[L6]** Friston, Harrison and Penny (2003), author PDF from <https://www.fil.ion.ucl.ac.uk/~karl/Dynamic%20causal%20modelling.pdf>, read in full text 27 September 2026 (received and accepted dates, methods of both empirical examples, software note). Smith et al. (2011) was also read in full on 28 September 2026 for its treatment of DCM.

# Glossary

| Term | Meaning | Pronunciation | Value or range |
|---|---|---|---|
| A, B, C matrices | In DCM: A is intrinsic (endogenous) coupling, B is modulation of coupling by an input, C is the direct effect of inputs on regions. spDCM mainly estimates A. | | Rates in hertz |
| AAL | Automated Anatomical Labeling atlas | "A-A-L" | 90 regions (v1 abstract), later versions more |
| AC-PC | Line through the anterior and posterior commissures; the axis of Talairach space | "A-C, P-C" | |
| ALFF | Amplitude of low-frequency fluctuation | "alf" | Band 0.01 to 0.08 Hz in Zang 2007 |
| Balloon model | Model of blood volume and deoxyhaemoglobin dynamics in a venous compartment, DCM's haemodynamic core | | |
| Bilinear | Linear in states and in inputs separately, with a product term (the B matrix) | "by-linear" | |
| BIDS | Brain Imaging Data Structure | "bids" | |
| BMA / BMR / BMS | Bayesian model averaging / reduction / selection | | |
| BOLD | Blood oxygenation level-dependent contrast | "bold" | Signal changes of a few percent (4.3% in Bandettini 1992; 5 to 20% at 4 T in Ogawa 1992) |
| CompCor | Component-based noise correction | "comp-cor" | |
| Cross-spectral density (CSD) | Frequency-domain covariance between two time series; its zero-lag integral relates to correlation | | spDCM default 1/128 to 0.1 Hz, 32 bins |
| Cytoarchitecture | Organisation of cell types and layers seen under the microscope | "sy-toe-architecture" | |
| DCM | Dynamic causal modelling | "D-C-M" | |
| DMN | Default mode network (here mPFC, PCC, LIPC, RIPC) | | |
| Effective connectivity | Directed influence one neural population exerts on another | | |
| Eigenvariate | The first principal component of the voxel time series in a VOI, what SPM uses as the regional signal | "eye-gen-variate" | |
| EPI | Echo-planar imaging | "E-P-I" | TR about 0.5 to 3 s in practice |
| F (free energy) | Variational lower bound on log model evidence, the score DCM maximises | | In nats; differences above about 3 are conventionally "strong" evidence [UNVERIFIED convention threshold] |
| Functional connectivity | Statistical dependence (for example correlation) between regional signals, undirected | | Pearson r from -1 to 1 |
| GLM | General linear model | | |
| HRF | Haemodynamic response function | | Peak about 5 to 6 s after a brief event [UNVERIFIED] |
| ICA | Independent component analysis | | |
| ICBM152 | Template averaged from 152 ICBM scans; linear and nonlinear (2009) versions | "I-C-B-M one-fifty-two" | |
| LIPC / RIPC | Left / right lateral parietal DMN nodes; read as inferior parietal (SPM manual) or intraparietal (Sharaev 2016) | | |
| MNI305 | Template averaged from 305 scans at the Montreal Neurological Institute | | |
| ICBM 2009c asymmetric | The ICBM 2009c nonlinear asymmetric template, named MNI152NLin2009cAsym in fMRIPrep and TemplateFlow | | |
| mPFC / PCC | Medial prefrontal cortex / posterior cingulate cortex | | |
| NMR | Nuclear magnetic resonance | | |
| Parcellation | Division of the brain into non-overlapping labelled regions | | |
| PEB | Parametric empirical Bayes: a group-level GLM over DCM parameters | "peb" | |
| Pp | Posterior probability that a parameter or effect is present | | 0 to 1; 0.95 is the common reporting threshold |
| PPI | Psychophysiological interaction | | |
| Probabilistic atlas | Each voxel carries the probability of belonging to each label across subjects | | 0 to 1 per label |
| rDCM | Regression DCM | | |
| ReHo | Regional homogeneity, Kendall's coefficient of concordance among neighbouring voxels | "ree-ho" | 0 to 1 |
| RETROICOR | Retrospective image-based correction of cardiac and respiratory noise | "retro-I-cor" | |
| sDCM | Stochastic DCM | | |
| SEM | Structural equation modelling | | |
| SMS / multiband | Simultaneous multi-slice excitation | | Acceleration factors 2 to 16 (Moeller 2010 reports 16-fold) |
| spDCM | Spectral DCM for resting-state fMRI | "spectral D-C-M" | |
| SPM | Statistical parametric mapping, and the MATLAB software of that name | | Versions 91 to 25 |
| T (tesla) | Unit of magnetic field strength | "tess-la" | Clinical fMRI 1.5 to 3 T; research up to 7 T and beyond |
| T2, T2* | Transverse relaxation time; T2* includes field inhomogeneity and carries the BOLD effect | "T-two star" | Tens of milliseconds in brain at 3 T [UNVERIFIED] |
| Talairach space | Coordinate system from the 1988 Talairach and Tournoux atlas | "tah-lie-rack" | |
| Template | Reference brain image defining a coordinate space | | |
| TE / TR | Echo time / repetition time | | DCM 2003: TE 40 ms, TR 1.7 s and 3.22 s |
| VOI | Volume of interest (the region from which a node's signal is extracted) | | Conventionally 8 mm radius spheres in spDCM examples |

# Verification note and references

Each DOI was looked up on Crossref on 27 September 2026, and the first author and year were compared by script. Of 233 records, 230 matched. The other 3 were checked by title and are the correct papers with faults in the Crossref record: Evans et al. 1993 (no year given; taken from the conference DOI), McIntosh and Gonzalez-Lima 1994 (name stored as "McLntosh"), and Zang et al. 2007 (given and family names swapped). For Büchel and Friston 1997, Crossref lists only the first author; the second was taken from Europe PMC. The check was repeated on 29 December 2026 with 229 matches: the fourth difference is the 2009 translation of von Economo and Koskinas, where Crossref lists only the editor. The records are in `build/verified.json` and `references-verified.csv`, and `build/check_dois.py` repeats the check.

Abraham, A., Pedregosa, F., Eickenberg, M., Gervais, P., Mueller, A., Kossaifi, J., et al. (2014). Machine learning for neuroimaging with scikit-learn. *Frontiers in Neuroinformatics* 8. <https://doi.org/10.3389/fninf.2014.00014>

Aertsen, A. M., Gerstein, G. L., Habib, M. K., Palm, G. (1989). Dynamics of neuronal firing correlation: modulation of "effective connectivity". *Journal of Neurophysiology* 61(5), 900-917. <https://doi.org/10.1152/jn.1989.61.5.900>

Almgren, H., Van de Steen, F., Kühn, S., Razi, A., Friston, K., Marinazzo, D. (2018). Variability and reliability of effective connectivity within the core default mode network: A multi-site longitudinal spectral DCM study. *NeuroImage* 183, 757-768. <https://doi.org/10.1016/j.neuroimage.2018.08.053>

Amunts, K., Lepage, C., Borgeat, L., Mohlberg, H., Dickscheid, T., Rousseau, M., et al. (2013). BigBrain: An Ultrahigh-Resolution 3D Human Brain Model. *Science* 340(6139), 1472-1475. <https://doi.org/10.1126/science.1235381>

Amunts, K., Mohlberg, H., Bludau, S., Zilles, K. (2020). Julich-Brain: A 3D probabilistic atlas of the human brain’s cytoarchitecture. *Science* 369(6506), 988-992. <https://doi.org/10.1126/science.abb4588>

Andersson, J. L. R., Skare, S., Ashburner, J. (2003). How to correct susceptibility distortions in spin-echo echo-planar images: application to diffusion tensor imaging. *NeuroImage* 20(2), 870-888. <https://doi.org/10.1016/S1053-8119(03)00336-7>

Arslan, S., Ktena, S. I., Makropoulos, A., Robinson, E. C., Rueckert, D., Parisot, S. (2018). Human brain mapping: A systematic comparison of parcellation methods for the human cerebral cortex. *NeuroImage* 170, 5-30. <https://doi.org/10.1016/j.neuroimage.2017.04.014>

Ashburner, J., Friston, K. J. (2005). Unified segmentation. *NeuroImage* 26(3), 839-851. <https://doi.org/10.1016/j.neuroimage.2005.02.018>

Ashburner, J. (2007). A fast diffeomorphic image registration algorithm. *NeuroImage* 38(1), 95-113. <https://doi.org/10.1016/j.neuroimage.2007.07.007>

Ashburner, J. (2012). SPM: A history. *NeuroImage* 62(2), 791-800. <https://doi.org/10.1016/j.neuroimage.2011.10.025>

Avants, B., Epstein, C., Grossman, M., Gee, J. (2008). Symmetric diffeomorphic image registration with cross-correlation: Evaluating automated labeling of elderly and neurodegenerative brain. *Medical Image Analysis* 12(1), 26-41. <https://doi.org/10.1016/j.media.2007.06.004>

Bandettini, P. A., Wong, E. C., Hinks, R. S., Tikofsky, R. S., Hyde, J. S. (1992). Time course EPI of human brain function during task activation. *Magnetic Resonance in Medicine* 25(2), 390-397. <https://doi.org/10.1002/mrm.1910250220>

Bandettini, P. A. (2012). Twenty years of functional MRI: The science and the stories. *NeuroImage* 62(2), 575-588. <https://doi.org/10.1016/j.neuroimage.2012.04.026>

Beckmann, C. F., DeLuca, M., Devlin, J. T., Smith, S. M. (2005). Investigations into resting-state connectivity using independent component analysis. *Philosophical Transactions of the Royal Society B: Biological Sciences* 360(1457), 1001-1013. <https://doi.org/10.1098/rstb.2005.1634>

Behzadi, Y., Restom, K., Liau, J., Liu, T. T. (2007). A component based noise correction method (CompCor) for BOLD and perfusion based fMRI. *NeuroImage* 37(1), 90-101. <https://doi.org/10.1016/j.neuroimage.2007.04.042>

Belliveau, J. W., Kennedy, D. N., McKinstry, R. C., Buchbinder, B. R., Weisskoff, R. M., Cohen, M. S., et al. (1991). Functional Mapping of the Human Visual Cortex by Magnetic Resonance Imaging. *Science* 254(5032), 716-719. <https://doi.org/10.1126/science.1948051>

Bianciardi, M., Toschi, N., Edlow, B. L., Eichner, C., Setsompop, K., Polimeni, J. R., et al. (2015). Toward an In Vivo Neuroimaging Template of Human Brainstem Nuclei of the Ascending Arousal, Autonomic, and Motor Systems. *Brain Connectivity* 5(10), 597-607. <https://doi.org/10.1089/brain.2015.0347>

Birn, R. M., Diamond, J. B., Smith, M. A., Bandettini, P. A. (2006). Separating respiratory-variation-related fluctuations from neuronal-activity-related fluctuations in fMRI. *NeuroImage* 31(4), 1536-1548. <https://doi.org/10.1016/j.neuroimage.2006.02.048>

Biswal, B., Zerrin Yetkin, F., Haughton, V. M., Hyde, J. S. (1995). Functional connectivity in the motor cortex of resting human brain using echo‐planar mri. *Magnetic Resonance in Medicine* 34(4), 537-541. <https://doi.org/10.1002/mrm.1910340409>

Biswal, B. B., Mennes, M., Zuo, X., Gohel, S., Kelly, C., Smith, S. M., et al. (2010). Toward discovery science of human brain function. *Proceedings of the National Academy of Sciences* 107(10), 4734-4739. <https://doi.org/10.1073/pnas.0911855107>

Bloch, F. (1946). Nuclear Induction. *Physical Review* 70(7-8), 460-474. <https://doi.org/10.1103/PhysRev.70.460>

Bohland, J. W., Bokil, H., Allen, C. B., Mitra, P. P. (2009). The Brain Atlas Concordance Problem: Quantitative Comparison of Anatomical Parcellations. *PLoS ONE* 4(9), e7200. <https://doi.org/10.1371/journal.pone.0007200>

Botvinik-Nezer, R., Holzmeister, F., Camerer, C. F., Dreber, A., Huber, J., Johannesson, M., et al. (2020). Variability in the analysis of a single neuroimaging dataset by many teams. *Nature* 582(7810), 84-88. <https://doi.org/10.1038/s41586-020-2314-9>

Boynton, G. M., Engel, S. A., Glover, G. H., Heeger, D. J. (1996). Linear Systems Analysis of Functional Magnetic Resonance Imaging in Human V1. *The Journal of Neuroscience* 16(13), 4207-4221. <https://doi.org/10.1523/JNEUROSCI.16-13-04207.1996>

Brett, M., Johnsrude, I. S., Owen, A. M. (2002). The problem of functional localization in the human brain. *Nature Reviews Neuroscience* 3(3), 243-249. <https://doi.org/10.1038/nrn756>

Brodmann, K., Garey, L. J. (1999). Brodmann's ‘Localisation in the Cerebral Cortex’ (1909 original; English translation by L. J. Garey). <https://doi.org/10.1142/p151>

Buckner, R. L., Bandettini, P. A., O’Craven, K. M., Savoy, R. L., Petersen, S. E., Raichle, M. E., et al. (1996). Detection of cortical activation during averaged single trials of a cognitive task using functional magnetic resonance imaging. *Proceedings of the National Academy of Sciences* 93(25), 14878-14883. <https://doi.org/10.1073/pnas.93.25.14878>

Buckner, R. L., Andrews‐Hanna, J. R., Schacter, D. L. (2008). The Brain's Default Network. *Annals of the New York Academy of Sciences* 1124(1), 1-38. <https://doi.org/10.1196/annals.1440.011>

Buckner, R. L., Krienen, F. M., Castellanos, A., Diaz, J. C., Yeo, B. T. T. (2011). The organization of the human cerebellum estimated by intrinsic functional connectivity. *Journal of Neurophysiology* 106(5), 2322-2345. <https://doi.org/10.1152/jn.00339.2011>

Buxton, R. B., Wong, E. C., Frank, L. R. (1998). Dynamics of blood flow and oxygenation changes during brain activation: The balloon model. *Magnetic Resonance in Medicine* 39(6), 855-864. <https://doi.org/10.1002/mrm.1910390602>

Büchel, C., Friston, K. J. (1997). Modulation of connectivity in visual pathways by attention: cortical interactions evaluated with structural equation modelling and fMRI. *Cerebral Cortex* 7(8), 768-778. <https://doi.org/10.1093/cercor/7.8.768>

Chang, C., Glover, G. H. (2010). Time-frequency dynamics of resting-state brain connectivity measured with fMRI. *NeuroImage* 50(1), 81-98. <https://doi.org/10.1016/j.neuroimage.2009.12.011>

Choi, E. Y., Yeo, B. T. T., Buckner, R. L. (2012). The organization of the human striatum estimated by intrinsic functional connectivity. *Journal of Neurophysiology* 108(8), 2242-2263. <https://doi.org/10.1152/jn.00270.2012>

Ciric, R., Wolf, D. H., Power, J. D., Roalf, D. R., Baum, G. L., Ruparel, K., et al. (2017). Benchmarking of participant-level confound regression strategies for the control of motion artifact in studies of functional connectivity. *NeuroImage* 154, 174-187. <https://doi.org/10.1016/j.neuroimage.2017.03.020>

Ciric, R., Thompson, W. H., Lorenz, R., Goncalves, M., MacNicol, E. E., Markiewicz, C. J., et al. (2022). TemplateFlow: FAIR-sharing of multi-scale, multi-species brain models. *Nature Methods* 19(12), 1568-1571. <https://doi.org/10.1038/s41592-022-01681-2>

Collins, D. L., Neelin, P., Peters, T. M., Evans, A. C. (1994). Automatic 3D Intersubject Registration of MR Volumetric Data in Standardized Talairach Space. *Journal of Computer Assisted Tomography* 18(2), 192-205. <https://doi.org/10.1097/00004728-199403000-00005>

Cox, R. W. (1996). AFNI: Software for Analysis and Visualization of Functional Magnetic Resonance Neuroimages. *Computers and Biomedical Research* 29(3), 162-173. <https://doi.org/10.1006/cbmr.1996.0014>

Cox, R. W. (2012). AFNI: What a long strange trip it's been. *NeuroImage* 62(2), 743-747. <https://doi.org/10.1016/j.neuroimage.2011.08.056>

Craddock, R. C., James, G. A., Holtzheimer, P. E., Hu, X. P., Mayberg, H. S. (2012). A whole brain fMRI atlas generated via spatially constrained spectral clustering. *Human Brain Mapping* 33(8), 1914-1928. <https://doi.org/10.1002/hbm.21333>

Dadi, K., Varoquaux, G., Machlouzarides-Shalit, A., Gorgolewski, K. J., Wassermann, D., Thirion, B., et al. (2020). Fine-grain atlases of functional modes for fMRI analysis. *NeuroImage* 221, 117126. <https://doi.org/10.1016/j.neuroimage.2020.117126>

Dale, A. M., Fischl, B., Sereno, M. I. (1999). Cortical Surface-Based Analysis. *NeuroImage* 9(2), 179-194. <https://doi.org/10.1006/nimg.1998.0395>

Damadian, R. (1971). Tumor Detection by Nuclear Magnetic Resonance. *Science* 171(3976), 1151-1153. <https://doi.org/10.1126/science.171.3976.1151>

Damoiseaux, J. S., Rombouts, S. A. R. B., Barkhof, F., Scheltens, P., Stam, C. J., Smith, S. M., et al. (2006). Consistent resting-state networks across healthy subjects. *Proceedings of the National Academy of Sciences* 103(37), 13848-13853. <https://doi.org/10.1073/pnas.0601417103>

Daunizeau, J., David, O., Stephan, K. E. (2011). Dynamic causal modelling: A critical review of the biophysical and statistical foundations. *NeuroImage* 58(2), 312-322. <https://doi.org/10.1016/j.neuroimage.2009.11.062>

Daunizeau, J., Stephan, K. E., Friston, K. J. (2012). Stochastic dynamic causal modelling of fMRI data: Should we care about neural noise?. *NeuroImage* 62(1), 464-481. <https://doi.org/10.1016/j.neuroimage.2012.04.061>

David, O., Friston, K. J. (2003). A neural mass model for MEG/EEG:. *NeuroImage* 20(3), 1743-1755. <https://doi.org/10.1016/j.neuroimage.2003.07.015>

David, O., Kiebel, S. J., Harrison, L. M., Mattout, J., Kilner, J. M., Friston, K. J. (2006). Dynamic causal modeling of evoked responses in EEG and MEG. *NeuroImage* 30(4), 1255-1272. <https://doi.org/10.1016/j.neuroimage.2005.10.045>

Desikan, R. S., Ségonne, F., Fischl, B., Quinn, B. T., Dickerson, B. C., Blacker, D., et al. (2006). An automated labeling system for subdividing the human cerebral cortex on MRI scans into gyral based regions of interest. *NeuroImage* 31(3), 968-980. <https://doi.org/10.1016/j.neuroimage.2006.01.021>

Destrieux, C., Fischl, B., Dale, A., Halgren, E. (2010). Automatic parcellation of human cortical gyri and sulci using standard anatomical nomenclature. *NeuroImage* 53(1), 1-15. <https://doi.org/10.1016/j.neuroimage.2010.06.010>

Di, X., Biswal, B. B. (2014). Identifying the default mode network structure using dynamic causal modeling on resting-state functional magnetic resonance imaging. *NeuroImage* 86, 53-59. <https://doi.org/10.1016/j.neuroimage.2013.07.071>

Diedrichsen, J., Balsters, J. H., Flavell, J., Cussans, E., Ramnani, N. (2009). A probabilistic MR atlas of the human cerebellum. *NeuroImage* 46(1), 39-46. <https://doi.org/10.1016/j.neuroimage.2009.01.045>

Diedrichsen, J. (2006). A spatially unbiased atlas template of the human cerebellum. *NeuroImage* 33(1), 127-138. <https://doi.org/10.1016/j.neuroimage.2006.05.056>

Ding, S., Royall, J. J., Sunkin, S. M., Ng, L., Facer, B. A. C., Lesnar, P., et al. (2016). Comprehensive cellular‐resolution atlas of the adult human brain. *Journal of Comparative Neurology* 524(16), 3127-3481. <https://doi.org/10.1002/cne.24080>

Dosenbach, N. U. F., Nardos, B., Cohen, A. L., Fair, D. A., Power, J. D., Church, J. A., et al. (2010). Prediction of Individual Brain Maturity Using fMRI. *Science* 329(5997), 1358-1361. <https://doi.org/10.1126/science.1194144>

Eickhoff, S. B., Stephan, K. E., Mohlberg, H., Grefkes, C., Fink, G. R., Amunts, K., et al. (2005). A new SPM toolbox for combining probabilistic cytoarchitectonic maps and functional imaging data. *NeuroImage* 25(4), 1325-1335. <https://doi.org/10.1016/j.neuroimage.2004.12.034>

Eickhoff, S. B., Yeo, B. T. T., Genon, S. (2018). Imaging-based parcellations of the human brain. *Nature Reviews Neuroscience* 19(11), 672-686. <https://doi.org/10.1038/s41583-018-0071-7>

Eklund, A., Nichols, T. E., Knutsson, H. (2016). Cluster failure: Why fMRI inferences for spatial extent have inflated false-positive rates. *Proceedings of the National Academy of Sciences* 113(28), 7900-7905. <https://doi.org/10.1073/pnas.1602413113>

Esteban, O., Markiewicz, C. J., Blair, R. W., Moodie, C. A., Isik, A. I., Erramuzpe, A., et al. (2019). fMRIPrep: a robust preprocessing pipeline for functional MRI. *Nature Methods* 16(1), 111-116. <https://doi.org/10.1038/s41592-018-0235-4>

Evans, A. C., Collins, D. L., Mills, S. R., Brown, E. D., Kelly, R. L., Peters, T. M. (1993). 3D statistical neuroanatomical models from 305 MRI volumes. *1993 IEEE Conference Record Nuclear Science Symposium and Medical Imaging Conference*, 1813-1817. <https://doi.org/10.1109/NSSMIC.1993.373602>

Evans, A. C., Janke, A. L., Collins, D. L., Baillet, S. (2012). Brain templates and atlases. *NeuroImage* 62(2), 911-922. <https://doi.org/10.1016/j.neuroimage.2012.01.024>

Ewert, S., Plettig, P., Li, N., Chakravarty, M. M., Collins, D. L., Herrington, T. M., et al. (2018). Toward defining deep brain stimulation targets in MNI space: A subcortical atlas based on multimodal MRI, histology and structural connectivity. *NeuroImage* 170, 271-282. <https://doi.org/10.1016/j.neuroimage.2017.05.015>

Fan, L., Li, H., Zhuo, J., Zhang, Y., Wang, J., Chen, L., et al. (2016). The Human Brainnetome Atlas: A New Brain Atlas Based on Connectional Architecture. *Cerebral Cortex* 26(8), 3508-3526. <https://doi.org/10.1093/cercor/bhw157>

Feinberg, D. A., Moeller, S., Smith, S. M., Auerbach, E., Ramanna, S., Glasser, M. F., et al. (2010). Multiplexed Echo Planar Imaging for Sub-Second Whole Brain FMRI and Fast Diffusion Imaging. *PLoS ONE* 5(12), e15710. <https://doi.org/10.1371/journal.pone.0015710>

Fischl, B. (2004). Automatically Parcellating the Human Cerebral Cortex. *Cerebral Cortex* 14(1), 11-22. <https://doi.org/10.1093/cercor/bhg087>

Fischl, B. (2012). FreeSurfer. *NeuroImage* 62(2), 774-781. <https://doi.org/10.1016/j.neuroimage.2012.01.021>

Fonov, V., Evans, A., McKinstry, R., Almli, C., Collins, D. (2009). Unbiased nonlinear average age-appropriate brain templates from birth to adulthood. *NeuroImage* 47, S102. <https://doi.org/10.1016/S1053-8119(09)70884-5>

Fonov, V., Evans, A. C., Botteron, K., Almli, C. R., McKinstry, R. C., Collins, D. L. (2011). Unbiased average age-appropriate atlases for pediatric studies. *NeuroImage* 54(1), 313-327. <https://doi.org/10.1016/j.neuroimage.2010.07.033>

Fox, P. T., Lancaster, J. L. (2002). Mapping context and content: the BrainMap model. *Nature Reviews Neuroscience* 3(4), 319-321. <https://doi.org/10.1038/nrn789>

Fox, P. T., Raichle, M. E. (1986). Focal physiological uncoupling of cerebral blood flow and oxidative metabolism during somatosensory stimulation in human subjects. *Proceedings of the National Academy of Sciences* 83(4), 1140-1144. <https://doi.org/10.1073/pnas.83.4.1140>

Fox, P. T., Raichle, M. E., Mintun, M. A., Dence, C. (1988). Nonoxidative Glucose Consumption During Focal Physiologic Neural Activity. *Science* 241(4864), 462-464. <https://doi.org/10.1126/science.3260686>

Fox, M. D., Snyder, A. Z., Vincent, J. L., Corbetta, M., Van Essen, D. C., Raichle, M. E. (2005). The human brain is intrinsically organized into dynamic, anticorrelated functional networks. *Proceedings of the National Academy of Sciences* 102(27), 9673-9678. <https://doi.org/10.1073/pnas.0504136102>

Frazier, J. A., Chiu, S., Breeze, J. L., Makris, N., Lange, N., Kennedy, D. N., et al. (2005). Structural Brain Magnetic Resonance Imaging of Limbic and Thalamic Volumes in Pediatric Bipolar Disorder. *American Journal of Psychiatry* 162(7), 1256-1265. <https://doi.org/10.1176/appi.ajp.162.7.1256>

Friston, K. J., Büchel, C. (2000). Attentional modulation of effective connectivity from V2 to V5/MT in humans. *Proceedings of the National Academy of Sciences* 97(13), 7591-7596. <https://doi.org/10.1073/pnas.97.13.7591>

Friston, K., Penny, W. (2011). Post hoc Bayesian model selection. *NeuroImage* 56(4), 2089-2099. <https://doi.org/10.1016/j.neuroimage.2011.03.062>

Friston, K. J., Frith, C. D., Liddle, P. F., Frackowiak, R. S. J. (1991). Comparing Functional (PET) Images: The Assessment of Significant Change. *Journal of Cerebral Blood Flow & Metabolism* 11(4), 690-699. <https://doi.org/10.1038/jcbfm.1991.122>

Friston, K. J., Holmes, A. P., Worsley, K. J., Poline, J. ‐., Frith, C. D., Frackowiak, R. S. J. (1994). Statistical parametric maps in functional imaging: A general linear approach. *Human Brain Mapping* 2(4), 189-210. <https://doi.org/10.1002/hbm.460020402>

Friston, K. J., Ashburner, J., Frith, C. D., Poline, J. ‐., Heather, J. D., Frackowiak, R. S. J. (1995a). Spatial registration and normalization of images. *Human Brain Mapping* 3(3), 165-189. <https://doi.org/10.1002/hbm.460030303>

Friston, K. J., Holmes, A. P., Poline, J., Grasby, P. J., Williams, S. C. R., Frackowiak, R. S. J., et al. (1995b). Analysis of fMRI Time-Series Revisited. *NeuroImage* 2(1), 45-53. <https://doi.org/10.1006/nimg.1995.1007>

Friston, K. J., Williams, S., Howard, R., Frackowiak, R. S. J., Turner, R. (1996). Movement‐Related effects in fMRI time‐series. *Magnetic Resonance in Medicine* 35(3), 346-355. <https://doi.org/10.1002/mrm.1910350312>

Friston, K. J., Buechel, C., Fink, G. R., Morris, J., Rolls, E., Dolan, R. J. (1997). Psychophysiological and Modulatory Interactions in Neuroimaging. *NeuroImage* 6(3), 218-229. <https://doi.org/10.1006/nimg.1997.0291>

Friston, K. J., Fletcher, P., Josephs, O., Holmes, A., Rugg, M. D., Turner, R. (1998). Event-Related fMRI: Characterizing Differential Responses. *NeuroImage* 7(1), 30-40. <https://doi.org/10.1006/nimg.1997.0306>

Friston, K. J., Mechelli, A., Turner, R., Price, C. J. (2000). Nonlinear Responses in fMRI: The Balloon Model, Volterra Kernels, and Other Hemodynamics. *NeuroImage* 12(4), 466-477. <https://doi.org/10.1006/nimg.2000.0630>

Friston, K. J., Harrison, L., Penny, W. (2003). Dynamic causal modelling. *NeuroImage* 19(4), 1273-1302. <https://doi.org/10.1016/S1053-8119(03)00202-7>

Friston, K., Mattout, J., Trujillo-Barreto, N., Ashburner, J., Penny, W. (2007). Variational free energy and the Laplace approximation. *NeuroImage* 34(1), 220-234. <https://doi.org/10.1016/j.neuroimage.2006.08.035>

Friston, K. J., Trujillo-Barreto, N., Daunizeau, J. (2008). DEM: A variational treatment of dynamic systems. *NeuroImage* 41(3), 849-885. <https://doi.org/10.1016/j.neuroimage.2008.02.054>

Friston, K. J., Li, B., Daunizeau, J., Stephan, K. E. (2011). Network discovery with DCM. *NeuroImage* 56(3), 1202-1221. <https://doi.org/10.1016/j.neuroimage.2010.12.039>

Friston, K. J., Bastos, A., Litvak, V., Stephan, K. E., Fries, P., Moran, R. J. (2012). DCM for complex-valued data: Cross-spectra, coherence and phase-delays. *NeuroImage* 59(1), 439-455. <https://doi.org/10.1016/j.neuroimage.2011.07.048>

Friston, K., Moran, R., Seth, A. K. (2013). Analysing connectivity with Granger causality and dynamic causal modelling. *Current Opinion in Neurobiology* 23(2), 172-178. <https://doi.org/10.1016/j.conb.2012.11.010>

Friston, K. J., Kahan, J., Razi, A., Stephan, K. E., Sporns, O. (2014a). On nodes and modes in resting state fMRI. *NeuroImage* 99, 533-547. <https://doi.org/10.1016/j.neuroimage.2014.05.056>

Friston, K. J., Kahan, J., Biswal, B., Razi, A. (2014b). A DCM for resting state fMRI. *NeuroImage* 94, 396-407. <https://doi.org/10.1016/j.neuroimage.2013.12.009>

Friston, K. J., Litvak, V., Oswal, A., Razi, A., Stephan, K. E., van Wijk, B. C. M., et al. (2016). Bayesian model reduction and empirical Bayes for group (DCM) studies. *NeuroImage* 128, 413-431. <https://doi.org/10.1016/j.neuroimage.2015.11.015>

Friston, K. J., Preller, K. H., Mathys, C., Cagnan, H., Heinzle, J., Razi, A., et al. (2019). Dynamic causal modelling revisited. *NeuroImage* 199, 730-744. <https://doi.org/10.1016/j.neuroimage.2017.02.045>

Friston, K. J. (1994). Functional and effective connectivity in neuroimaging: A synthesis. *Human Brain Mapping* 2(1-2), 56-78. <https://doi.org/10.1002/hbm.460020107>

Friston, K. J. (2002). Bayesian Estimation of Dynamical Systems: An Application to fMRI. *NeuroImage* 16(2), 513-530. <https://doi.org/10.1006/nimg.2001.1044>

Friston, K. (2009). Causal Modelling and Brain Connectivity in Functional Magnetic Resonance Imaging. *PLoS Biology* 7(2), e1000033. <https://doi.org/10.1371/journal.pbio.1000033>

Frässle, S., Lomakina, E. I., Razi, A., Friston, K. J., Buhmann, J. M., Stephan, K. E. (2017). Regression DCM for fMRI. *NeuroImage* 155, 406-421. <https://doi.org/10.1016/j.neuroimage.2017.02.090>

Frässle, S., Manjaly, Z. M., Do, C. T., Kasper, L., Pruessmann, K. P., Stephan, K. E. (2021a). Whole-brain estimates of directed connectivity for human connectomics. *NeuroImage* 225, 117491. <https://doi.org/10.1016/j.neuroimage.2020.117491>

Frässle, S., Aponte, E. A., Bollmann, S., Brodersen, K. H., Do, C. T., Harrison, O. K., et al. (2021b). TAPAS: An Open-Source Software Package for Translational Neuromodeling and Computational Psychiatry. *Frontiers in Psychiatry* 12. <https://doi.org/10.3389/fpsyt.2021.680811>

Gilson, M., Moreno-Bote, R., Ponce-Alvarez, A., Ritter, P., Deco, G. (2016). Estimation of Directed Effective Connectivity from fMRI Functional Connectivity Hints at Asymmetries of Cortical Connectome. *PLOS Computational Biology* 12(3), e1004762. <https://doi.org/10.1371/journal.pcbi.1004762>

Glasser, M. F., Sotiropoulos, S. N., Wilson, J. A., Coalson, T. S., Fischl, B., Andersson, J. L., et al. (2013). The minimal preprocessing pipelines for the Human Connectome Project. *NeuroImage* 80, 105-124. <https://doi.org/10.1016/j.neuroimage.2013.04.127>

Glasser, M. F., Coalson, T. S., Robinson, E. C., Hacker, C. D., Harwell, J., Yacoub, E., et al. (2016). A multi-modal parcellation of human cerebral cortex. *Nature* 536(7615), 171-178. <https://doi.org/10.1038/nature18933>

Glover, G. H., Li, T., Ress, D. (2000). Image-based method for retrospective correction of physiological motion effects in fMRI: RETROICOR. *Magnetic Resonance in Medicine* 44(1), 162-167. <https://doi.org/10.1002/1522-2594(200007)44:1<162::AID-MRM23>3.0.CO;2-E>

Glover, G. H. (1999). Deconvolution of Impulse Response in Event-Related BOLD fMRI1. *NeuroImage* 9(4), 416-429. <https://doi.org/10.1006/nimg.1998.0419>

Goldstein, J. M., Seidman, L. J., Makris, N., Ahern, T., O’Brien, L. M., Caviness, V. S., et al. (2007). Hypothalamic Abnormalities in Schizophrenia: Sex Effects and Genetic Vulnerability. *Biological Psychiatry* 61(8), 935-945. <https://doi.org/10.1016/j.biopsych.2006.06.027>

Gordon, E. M., Laumann, T. O., Adeyemo, B., Huckins, J. F., Kelley, W. M., Petersen, S. E. (2016). Generation and Evaluation of a Cortical Area Parcellation from Resting-State Correlations. *Cerebral Cortex* 26(1), 288-303. <https://doi.org/10.1093/cercor/bhu239>

Gorgolewski, K., Burns, C. D., Madison, C., Clark, D., Halchenko, Y. O., Waskom, M. L., et al. (2011). Nipype: A Flexible, Lightweight and Extensible Neuroimaging Data Processing Framework in Python. *Frontiers in Neuroinformatics* 5. <https://doi.org/10.3389/fninf.2011.00013>

Gorgolewski, K. J., Auer, T., Calhoun, V. D., Craddock, R. C., Das, S., Duff, E. P., et al. (2016). The brain imaging data structure, a format for organizing and describing outputs of neuroimaging experiments. *Scientific Data* 3(1). <https://doi.org/10.1038/sdata.2016.44>

Gorgolewski, K. J., Durnez, J., Poldrack, R. A. (2017). Preprocessed Consortium for Neuropsychiatric Phenomics dataset. *F1000Research* 6, 1262. <https://doi.org/10.12688/f1000research.11964.2>

Grabner, G., Janke, A. L., Budge, M. M., Smith, D., Pruessner, J., Collins, D. L. (2006). Symmetric Atlasing and Model Based Segmentation: An Application to the Hippocampus in Older Adults. *Lecture Notes in Computer Science*, 58-66. <https://doi.org/10.1007/11866763_8>

Greicius, M. D., Krasnow, B., Reiss, A. L., Menon, V. (2003). Functional connectivity in the resting brain: A network analysis of the default mode hypothesis. *Proceedings of the National Academy of Sciences* 100(1), 253-258. <https://doi.org/10.1073/pnas.0135058100>

Greve, D. N., Fischl, B. (2009). Accurate and robust brain image alignment using boundary-based registration. *NeuroImage* 48(1), 63-72. <https://doi.org/10.1016/j.neuroimage.2009.06.060>

Griffanti, L., Salimi-Khorshidi, G., Beckmann, C. F., Auerbach, E. J., Douaud, G., Sexton, C. E., et al. (2014). ICA-based artefact removal and accelerated fMRI acquisition for improved resting state network imaging. *NeuroImage* 95, 232-247. <https://doi.org/10.1016/j.neuroimage.2014.03.034>

Griswold, M. A., Jakob, P. M., Heidemann, R. M., Nittka, M., Jellus, V., Wang, J., et al. (2002). Generalized autocalibrating partially parallel acquisitions (GRAPPA). *Magnetic Resonance in Medicine* 47(6), 1202-1210. <https://doi.org/10.1002/mrm.10171>

Havlicek, M., Roebroeck, A., Friston, K., Gardumi, A., Ivanov, D., Uludag, K. (2015). Physiologically informed dynamic causal modeling of fMRI data. *NeuroImage* 122, 355-372. <https://doi.org/10.1016/j.neuroimage.2015.07.078>

Hawrylycz, M. J., Lein, E. S., Guillozet-Bongaarts, A. L., Shen, E. H., Ng, L., Miller, J. A., et al. (2012). An anatomically comprehensive atlas of the adult human brain transcriptome. *Nature* 489(7416), 391-399. <https://doi.org/10.1038/nature11405>

Holmes, C. J., Hoge, R., Collins, L., Woods, R., Toga, A. W., Evans, A. C. (1998). Enhancement of MR Images Using Registration for Signal Averaging. *Journal of Computer Assisted Tomography* 22(2), 324-333. <https://doi.org/10.1097/00004728-199803000-00032>

Hutchison, R. M., Womelsdorf, T., Allen, E. A., Bandettini, P. A., Calhoun, V. D., Corbetta, M., et al. (2013). Dynamic functional connectivity: Promise, issues, and interpretations. *NeuroImage* 80, 360-378. <https://doi.org/10.1016/j.neuroimage.2013.05.079>

Iglesias, J. E., Insausti, R., Lerma-Usabiaga, G., Bocchetta, M., Van Leemput, K., Greve, D. N., et al. (2018). A probabilistic atlas of the human thalamic nuclei combining ex vivo MRI and histology. *NeuroImage* 183, 314-326. <https://doi.org/10.1016/j.neuroimage.2018.08.012>

Jenkinson, M., Smith, S. (2001). A global optimisation method for robust affine registration of brain images. *Medical Image Analysis* 5(2), 143-156. <https://doi.org/10.1016/S1361-8415(01)00036-6>

Jenkinson, M., Bannister, P., Brady, M., Smith, S. (2002). Improved Optimization for the Robust and Accurate Linear Registration and Motion Correction of Brain Images. *NeuroImage* 17(2), 825-841. <https://doi.org/10.1006/nimg.2002.1132>

Jenkinson, M., Beckmann, C. F., Behrens, T. E. J., Woolrich, M. W., Smith, S. M. (2012). FSL. *NeuroImage* 62(2), 782-790. <https://doi.org/10.1016/j.neuroimage.2011.09.015>

Jezzard, P., Balaban, R. S. (1995). Correction for geometric distortion in echo planar images from B0 field variations. *Magnetic Resonance in Medicine* 34(1), 65-73. <https://doi.org/10.1002/mrm.1910340111>

Josephs, O., Turner, R., Friston, K. (1997). Event-related f MRI. *Human Brain Mapping* 5(4), 243-248. <https://doi.org/10.1002/(SICI)1097-0193(1997)5:4<243::AID-HBM7>3.0.CO;2-3>

Kahan, J., Foltynie, T. (2013). Understanding DCM: Ten simple rules for the clinician. *NeuroImage* 83, 542-549. <https://doi.org/10.1016/j.neuroimage.2013.07.008>

Kasper, L., Bollmann, S., Diaconescu, A. O., Hutton, C., Heinzle, J., Iglesias, S., et al. (2017). The PhysIO Toolbox for Modeling Physiological Noise in fMRI Data. *Journal of Neuroscience Methods* 276, 56-72. <https://doi.org/10.1016/j.jneumeth.2016.10.019>

Kiebel, S. J., David, O., Friston, K. J. (2006). Dynamic causal modelling of evoked responses in EEG/MEG with lead field parameterization. *NeuroImage* 30(4), 1273-1284. <https://doi.org/10.1016/j.neuroimage.2005.12.055>

Klein, A., Tourville, J. (2012). 101 Labeled Brain Images and a Consistent Human Cortical Labeling Protocol. *Frontiers in Neuroscience* 6. <https://doi.org/10.3389/fnins.2012.00171>

Kong, R., Li, J., Orban, C., Sabuncu, M. R., Liu, H., Schaefer, A., et al. (2019). Spatial Topography of Individual-Specific Cortical Networks Predicts Human Cognition, Personality, and Emotion. *Cerebral Cortex* 29(6), 2533-2551. <https://doi.org/10.1093/cercor/bhy123>

Krauth, A., Blanc, R., Poveda, A., Jeanmonod, D., Morel, A., Székely, G. (2010). A mean three-dimensional atlas of the human thalamus: Generation from multiple histological data. *NeuroImage* 49(3), 2053-2062. <https://doi.org/10.1016/j.neuroimage.2009.10.042>

Kumar, A., Welti, D., Ernst, R. R. (1975). NMR Fourier zeugmatography. *Journal of Magnetic Resonance (1969)* 18(1), 69-83. <https://doi.org/10.1016/0022-2364(75)90224-3>

Kundu, P., Inati, S. J., Evans, J. W., Luh, W., Bandettini, P. A. (2012). Differentiating BOLD and non-BOLD signals in fMRI time series using multi-echo EPI. *NeuroImage* 60(3), 1759-1770. <https://doi.org/10.1016/j.neuroimage.2011.12.028>

Kwong, K. K., Belliveau, J. W., Chesler, D. A., Goldberg, I. E., Weisskoff, R. M., Poncelet, B. P., et al. (1992). Dynamic magnetic resonance imaging of human brain activity during primary sensory stimulation. *Proceedings of the National Academy of Sciences* 89(12), 5675-5679. <https://doi.org/10.1073/pnas.89.12.5675>

Kwong, K. K. (2012). Record of a single fMRI experiment in May of 1991. *NeuroImage* 62(2), 610-612. <https://doi.org/10.1016/j.neuroimage.2011.07.089>

Lancaster, J. L., Woldorff, M. G., Parsons, L. M., Liotti, M., Freitas, C. S., Rainey, L., et al. (2000). Automated Talairach Atlas labels for functional brain mapping. *Human Brain Mapping* 10(3), 120-131. <https://doi.org/10.1002/1097-0193(200007)10:3<120::AID-HBM30>3.0.CO;2-8>

Lancaster, J. L., Tordesillas‐Gutiérrez, D., Martinez, M., Salinas, F., Evans, A., Zilles, K., et al. (2007). Bias between MNI and Talairach coordinates analyzed using the ICBM‐152 brain template. *Human Brain Mapping* 28(11), 1194-1205. <https://doi.org/10.1002/hbm.20345>

Larkman, D. J., Hajnal, J. V., Herlihy, A. H., Coutts, G. A., Young, I. R., Ehnholm, G. (2001). Use of multicoil arrays for separation of signal from multiple slices simultaneously excited. *Journal of Magnetic Resonance Imaging* 13(2), 313-317. <https://doi.org/10.1002/1522-2586(200102)13:2<313::AID-JMRI1045>3.0.CO;2-W>

Lauterbur, P. C. (1973). Image Formation by Induced Local Interactions: Examples Employing Nuclear Magnetic Resonance. *Nature* 242(5394), 190-191. <https://doi.org/10.1038/242190a0>

Li, B., Daunizeau, J., Stephan, K. E., Penny, W., Hu, D., Friston, K. (2011). Generalised filtering and stochastic DCM for fMRI. *NeuroImage* 58(2), 442-457. <https://doi.org/10.1016/j.neuroimage.2011.01.085>

Logothetis, N. K., Pauls, J., Augath, M., Trinath, T., Oeltermann, A. (2001). Neurophysiological investigation of the basis of the fMRI signal. *Nature* 412(6843), 150-157. <https://doi.org/10.1038/35084005>

Lohmann, G., Erfurth, K., Müller, K., Turner, R. (2012). Critical comments on dynamic causal modelling. *NeuroImage* 59(3), 2322-2329. <https://doi.org/10.1016/j.neuroimage.2011.09.025>

Makris, N., Goldstein, J. M., Kennedy, D., Hodge, S. M., Caviness, V. S., Faraone, S. V., et al. (2006). Decreased volume of left and total anterior insular lobule in schizophrenia. *Schizophrenia Research* 83(2-3), 155-171. <https://doi.org/10.1016/j.schres.2005.11.020>

Mansfield, P., Grannell, P. K. (1973). NMR 'diffraction' in solids?. *Journal of Physics C: Solid State Physics* 6(22), L422-L426. <https://doi.org/10.1088/0022-3719/6/22/007>

Mansfield, P. (1977). Multi-planar image formation using NMR spin echoes. *Journal of Physics C: Solid State Physics* 10(3), L55-L58. <https://doi.org/10.1088/0022-3719/10/3/004>

Marek, S., Tervo-Clemmens, B., Calabro, F. J., Montez, D. F., Kay, B. P., Hatoum, A. S., et al. (2022). Reproducible brain-wide association studies require thousands of individuals. *Nature* 603(7902), 654-660. <https://doi.org/10.1038/s41586-022-04492-9>

Markiewicz, C. J., Gorgolewski, K. J., Feingold, F., Blair, R., Halchenko, Y. O., Miller, E., et al. (2021). The OpenNeuro resource for sharing of neuroscience data. *eLife* 10. <https://doi.org/10.7554/eLife.71774>

Marreiros, A. C., Kiebel, S. J., Friston, K. J. (2008). Dynamic causal modelling for fMRI: A two-state model. *NeuroImage* 39(1), 269-278. <https://doi.org/10.1016/j.neuroimage.2007.08.019>

Mazziotta, J. C., Toga, A. W., Evans, A., Fox, P., Lancaster, J. (1995). A Probabilistic Atlas of the Human Brain: Theory and Rationale for Its Development. *NeuroImage* 2(2), 89-101. <https://doi.org/10.1006/nimg.1995.1012>

Mazziotta, J., Toga, A., Evans, A., Fox, P., Lancaster, J., Zilles, K., et al. (2001). A probabilistic atlas and reference system for the human brain: International Consortium for Brain Mapping (ICBM). *Philosophical Transactions of the Royal Society of London. Series B: Biological Sciences* 356(1412), 1293-1322. <https://doi.org/10.1098/rstb.2001.0915>

McIntosh, A. R., Gonzalez‐Lima, F. (1994). Structural equation modeling and its application to network analysis in functional brain imaging. *Human Brain Mapping* 2(1-2), 2-22. <https://doi.org/10.1002/hbm.460020104>

Mckeown, M. J., Makeig, S., Brown, G. G., Jung, T., Kindermann, S. S., Bell, A. J., et al. (1998). Analysis of fMRI data by blind separation into independent spatial components. *Human Brain Mapping* 6(3), 160-188. <https://doi.org/10.1002/(SICI)1097-0193(1998)6:3<160::AID-HBM5>3.0.CO;2-1>

Moeller, S., Yacoub, E., Olman, C. A., Auerbach, E., Strupp, J., Harel, N., et al. (2010). Multiband multislice GE‐EPI at 7 tesla, with 16‐fold acceleration using partial parallel imaging with application to high spatial and temporal whole‐brain fMRI. *Magnetic Resonance in Medicine* 63(5), 1144-1153. <https://doi.org/10.1002/mrm.22361>

Moran, R. J., Stephan, K. E., Seidenbecher, T., Pape, H. -., Dolan, R. J., Friston, K. J. (2009). Dynamic causal models of steady-state responses. *NeuroImage* 44(3), 796-811. <https://doi.org/10.1016/j.neuroimage.2008.09.048>

Murphy, K., Birn, R. M., Handwerker, D. A., Jones, T. B., Bandettini, P. A. (2009). The impact of global signal regression on resting state correlations: Are anti-correlated networks introduced?. *NeuroImage* 44(3), 893-905. <https://doi.org/10.1016/j.neuroimage.2008.09.036>

Novelli, L., Friston, K., Razi, A. (2024). Spectral dynamic causal modeling: A didactic introduction and its relationship with functional connectivity. *Network Neuroscience* 8(1), 178-202. <https://doi.org/10.1162/netn_a_00348>

Ogawa, S., Lee, T. (1990). Magnetic resonance imaging of blood vessels at high fields: In vivo and in vitro measurements and image simulation. *Magnetic Resonance in Medicine* 16(1), 9-18. <https://doi.org/10.1002/mrm.1910160103>

Ogawa, S., Lee, T. M., Kay, A. R., Tank, D. W. (1990a). Brain magnetic resonance imaging with contrast dependent on blood oxygenation. *Proceedings of the National Academy of Sciences* 87(24), 9868-9872. <https://doi.org/10.1073/pnas.87.24.9868>

Ogawa, S., Lee, T., Nayak, A. S., Glynn, P. (1990b). Oxygenation‐sensitive contrast in magnetic resonance image of rodent brain at high magnetic fields. *Magnetic Resonance in Medicine* 14(1), 68-78. <https://doi.org/10.1002/mrm.1910140108>

Ogawa, S., Tank, D. W., Menon, R., Ellermann, J. M., Kim, S. G., Merkle, H., et al. (1992). Intrinsic signal changes accompanying sensory stimulation: functional brain mapping with magnetic resonance imaging. *Proceedings of the National Academy of Sciences* 89(13), 5951-5955. <https://doi.org/10.1073/pnas.89.13.5951>

Ogawa, S. (2012). Finding the BOLD effect in brain images. *NeuroImage* 62(2), 608-609. <https://doi.org/10.1016/j.neuroimage.2012.01.091>

Parkes, L., Fulcher, B., Yücel, M., Fornito, A. (2018). An evaluation of the efficacy, reliability, and sensitivity of motion correction strategies for resting-state functional MRI. *NeuroImage* 171, 415-436. <https://doi.org/10.1016/j.neuroimage.2017.12.073>

Pauli, W. M., Nili, A. N., Tyszka, J. M. (2018). A high-resolution probabilistic in vivo atlas of human subcortical brain nuclei. *Scientific Data* 5(1). <https://doi.org/10.1038/sdata.2018.63>

Pauling, L., Coryell, C. D. (1936). The Magnetic Properties and Structure of Hemoglobin, Oxyhemoglobin and Carbonmonoxyhemoglobin. *Proceedings of the National Academy of Sciences* 22(4), 210-216. <https://doi.org/10.1073/pnas.22.4.210>

Penny, W. D., Stephan, K. E., Mechelli, A., Friston, K. J. (2004). Comparing dynamic causal models. *NeuroImage* 22(3), 1157-1172. <https://doi.org/10.1016/j.neuroimage.2004.03.026>

Penny, W. D., Stephan, K. E., Daunizeau, J., Rosa, M. J., Friston, K. J., Schofield, T. M., et al. (2010). Comparing Families of Dynamic Causal Models. *PLoS Computational Biology* 6(3), e1000709. <https://doi.org/10.1371/journal.pcbi.1000709>

Poldrack, R. A., Barch, D. M., Mitchell, J. P., Wager, T. D., Wagner, A. D., Devlin, J. T., et al. (2013). Toward open sharing of task-based fMRI data: the OpenfMRI project. *Frontiers in Neuroinformatics* 7. <https://doi.org/10.3389/fninf.2013.00012>

Poldrack, R. A., Congdon, E., Triplett, W., Gorgolewski, K. J., Karlsgodt, K. H., Mumford, J. A., et al. (2016). A phenome-wide examination of neural and cognitive function. *Scientific Data* 3(1). <https://doi.org/10.1038/sdata.2016.110>

Poldrack, R. A., Baker, C. I., Durnez, J., Gorgolewski, K. J., Matthews, P. M., Munafò, M. R., et al. (2017). Scanning the horizon: towards transparent and reproducible neuroimaging research. *Nature Reviews Neuroscience* 18(2), 115-126. <https://doi.org/10.1038/nrn.2016.167>

Power, J. D., Cohen, A. L., Nelson, S. M., Wig, G. S., Barnes, K. A., Church, J. A., et al. (2011). Functional Network Organization of the Human Brain. *Neuron* 72(4), 665-678. <https://doi.org/10.1016/j.neuron.2011.09.006>

Power, J. D., Barnes, K. A., Snyder, A. Z., Schlaggar, B. L., Petersen, S. E. (2012). Spurious but systematic correlations in functional connectivity MRI networks arise from subject motion. *NeuroImage* 59(3), 2142-2154. <https://doi.org/10.1016/j.neuroimage.2011.10.018>

Power, J. D., Mitra, A., Laumann, T. O., Snyder, A. Z., Schlaggar, B. L., Petersen, S. E. (2014). Methods to detect, characterize, and remove motion artifact in resting state fMRI. *NeuroImage* 84, 320-341. <https://doi.org/10.1016/j.neuroimage.2013.08.048>

Prando, G., Zorzi, M., Bertoldo, A., Corbetta, M., Zorzi, M., Chiuso, A. (2020). Sparse DCM for whole-brain effective connectivity from resting-state fMRI data. *NeuroImage* 208, 116367. <https://doi.org/10.1016/j.neuroimage.2019.116367>

Pruessmann, K. P., Weiger, M., Scheidegger, M. B., Boesiger, P. (1999). SENSE: Sensitivity encoding for fast MRI. *Magnetic Resonance in Medicine* 42(5), 952-962. <https://doi.org/10.1002/(SICI)1522-2594(199911)42:5<952::AID-MRM16>3.0.CO;2-S>

Pruim, R. H. R., Mennes, M., van Rooij, D., Llera, A., Buitelaar, J. K., Beckmann, C. F. (2015). ICA-AROMA: A robust ICA-based strategy for removing motion artifacts from fMRI data. *NeuroImage* 112, 267-277. <https://doi.org/10.1016/j.neuroimage.2015.02.064>

Purcell, E. M., Torrey, H. C., Pound, R. V. (1946). Resonance Absorption by Nuclear Magnetic Moments in a Solid. *Physical Review* 69(1-2), 37-38. <https://doi.org/10.1103/PhysRev.69.37>

Raichle, M. E., MacLeod, A. M., Snyder, A. Z., Powers, W. J., Gusnard, D. A., Shulman, G. L. (2001). A default mode of brain function. *Proceedings of the National Academy of Sciences* 98(2), 676-682. <https://doi.org/10.1073/pnas.98.2.676>

Ramsey, J. D., Hanson, S. J., Hanson, C., Halchenko, Y. O., Poldrack, R. A., Glymour, C. (2010). Six problems for causal inference from fMRI. *NeuroImage* 49(2), 1545-1558. <https://doi.org/10.1016/j.neuroimage.2009.08.065>

Razi, A., Kahan, J., Rees, G., Friston, K. J. (2015). Construct validation of a DCM for resting state fMRI. *NeuroImage* 106, 1-14. <https://doi.org/10.1016/j.neuroimage.2014.11.027>

Razi, A., Seghier, M. L., Zhou, Y., McColgan, P., Zeidman, P., Park, H., et al. (2017). Large-scale DCMs for resting-state fMRI. *Network Neuroscience* 1(3), 222-241. <https://doi.org/10.1162/NETN_a_00015>

Robinson, E. C., Jbabdi, S., Glasser, M. F., Andersson, J., Burgess, G. C., Harms, M. P., et al. (2014). MSM: A new flexible framework for Multimodal Surface Matching. *NeuroImage* 100, 414-426. <https://doi.org/10.1016/j.neuroimage.2014.05.069>

Roebroeck, A., Formisano, E., Goebel, R. (2005). Mapping directed influence over the brain using Granger causality and fMRI. *NeuroImage* 25(1), 230-242. <https://doi.org/10.1016/j.neuroimage.2004.11.017>

Rolls, E. T., Joliot, M., Tzourio-Mazoyer, N. (2015). Implementation of a new parcellation of the orbitofrontal cortex in the automated anatomical labeling atlas. *NeuroImage* 122, 1-5. <https://doi.org/10.1016/j.neuroimage.2015.07.075>

Rolls, E. T., Huang, C., Lin, C., Feng, J., Joliot, M. (2020). Automated anatomical labelling atlas 3. *NeuroImage* 206, 116189. <https://doi.org/10.1016/j.neuroimage.2019.116189>

Roy, C. S., Sherrington, C. S. (1890). On the Regulation of the Blood‐supply of the Brain. *The Journal of Physiology* 11(1-2), 85-158. <https://doi.org/10.1113/jphysiol.1890.sp000321>

Salimi-Khorshidi, G., Douaud, G., Beckmann, C. F., Glasser, M. F., Griffanti, L., Smith, S. M. (2014). Automatic denoising of functional MRI data: Combining independent component analysis and hierarchical fusion of classifiers. *NeuroImage* 90, 449-468. <https://doi.org/10.1016/j.neuroimage.2013.11.046>

Sanchez-Romero, R., Ramsey, J. D., Zhang, K., Glymour, M. R. K., Huang, B., Glymour, C. (2019). Estimating feedforward and feedback effective connections from fMRI time series: Assessments of statistical methods. *Network Neuroscience* 3(2), 274-306. <https://doi.org/10.1162/netn_a_00061>

Satterthwaite, T. D., Wolf, D. H., Loughead, J., Ruparel, K., Elliott, M. A., Hakonarson, H., et al. (2012). Impact of in-scanner head motion on multiple measures of functional connectivity: Relevance for studies of neurodevelopment in youth. *NeuroImage* 60(1), 623-632. <https://doi.org/10.1016/j.neuroimage.2011.12.063>

Satterthwaite, T. D., Elliott, M. A., Gerraty, R. T., Ruparel, K., Loughead, J., Calkins, M. E., et al. (2013). An improved framework for confound regression and filtering for control of motion artifact in the preprocessing of resting-state functional connectivity data. *NeuroImage* 64, 240-256. <https://doi.org/10.1016/j.neuroimage.2012.08.052>

Schaefer, A., Kong, R., Gordon, E. M., Laumann, T. O., Zuo, X., Holmes, A. J., et al. (2018). Local-Global Parcellation of the Human Cerebral Cortex from Intrinsic Functional Connectivity MRI. *Cerebral Cortex* 28(9), 3095-3114. <https://doi.org/10.1093/cercor/bhx179>

Seghier, M. L., Friston, K. J. (2013). Network discovery with large DCMs. *NeuroImage* 68, 181-191. <https://doi.org/10.1016/j.neuroimage.2012.12.005>

Seitzman, B. A., Gratton, C., Marek, S., Raut, R. V., Dosenbach, N. U. F., Schlaggar, B. L., et al. (2020). A set of functionally-defined brain regions with improved representation of the subcortex and cerebellum. *NeuroImage* 206, 116290. <https://doi.org/10.1016/j.neuroimage.2019.116290>

Seth, A. K., Barrett, A. B., Barnett, L. (2015). Granger Causality Analysis in Neuroscience and Neuroimaging. *The Journal of Neuroscience* 35(8), 3293-3297. <https://doi.org/10.1523/JNEUROSCI.4399-14.2015>

Setsompop, K., Gagoski, B. A., Polimeni, J. R., Witzel, T., Wedeen, V. J., Wald, L. L. (2012). Blipped‐controlled aliasing in parallel imaging for simultaneous multislice echo planar imaging with reduced g ‐factor penalty. *Magnetic Resonance in Medicine* 67(5), 1210-1224. <https://doi.org/10.1002/mrm.23097>

Sharaev, M. G., Zavyalova, V. V., Ushakov, V. L., Kartashov, S. I., Velichkovsky, B. M. (2016). Effective Connectivity within the Default Mode Network: Dynamic Causal Modeling of Resting-State fMRI Data. *Frontiers in Human Neuroscience* 10. <https://doi.org/10.3389/fnhum.2016.00014>

Shen, X., Tokoglu, F., Papademetris, X., Constable, R. T. (2013). Groupwise whole-brain parcellation from resting-state fMRI data for network node identification. *NeuroImage* 82, 403-415. <https://doi.org/10.1016/j.neuroimage.2013.05.081>

Shulman, G. L., Fiez, J. A., Corbetta, M., Buckner, R. L., Miezin, F. M., Raichle, M. E., et al. (1997). Common Blood Flow Changes across Visual Tasks: II. Decreases in Cerebral Cortex. *Journal of Cognitive Neuroscience* 9(5), 648-663. <https://doi.org/10.1162/jocn.1997.9.5.648>

Sladky, R., Friston, K. J., Tröstl, J., Cunnington, R., Moser, E., Windischberger, C. (2011). Slice-timing effects and their correction in functional MRI. *NeuroImage* 58(2), 588-594. <https://doi.org/10.1016/j.neuroimage.2011.06.078>

Smith, S. M., Jenkinson, M., Woolrich, M. W., Beckmann, C. F., Behrens, T. E. J., Johansen-Berg, H., et al. (2004). Advances in functional and structural MR image analysis and implementation as FSL. *NeuroImage* 23, S208-S219. <https://doi.org/10.1016/j.neuroimage.2004.07.051>

Smith, S. M., Fox, P. T., Miller, K. L., Glahn, D. C., Fox, P. M., Mackay, C. E., et al. (2009). Correspondence of the brain's functional architecture during activation and rest. *Proceedings of the National Academy of Sciences* 106(31), 13040-13045. <https://doi.org/10.1073/pnas.0905267106>

Smith, S. M., Miller, K. L., Salimi-Khorshidi, G., Webster, M., Beckmann, C. F., Nichols, T. E., et al. (2011). Network modelling methods for FMRI. *NeuroImage* 54(2), 875-891. <https://doi.org/10.1016/j.neuroimage.2010.08.063>

Stehling, M. K., Turner, R., Mansfield, P. (1991). Echo-Planar Imaging: Magnetic Resonance Imaging in a Fraction of a Second. *Science* 254(5028), 43-50. <https://doi.org/10.1126/science.1925560>

Stephan, K. E., Weiskopf, N., Drysdale, P. M., Robinson, P. A., Friston, K. J. (2007). Comparing hemodynamic models with DCM. *NeuroImage* 38(3), 387-401. <https://doi.org/10.1016/j.neuroimage.2007.07.040>

Stephan, K. E., Kasper, L., Harrison, L. M., Daunizeau, J., den Ouden, H. E. M., Breakspear, M., et al. (2008). Nonlinear dynamic causal models for fMRI. *NeuroImage* 42(2), 649-662. <https://doi.org/10.1016/j.neuroimage.2008.04.262>

Stephan, K. E., Penny, W. D., Daunizeau, J., Moran, R. J., Friston, K. J. (2009). Bayesian model selection for group studies. *NeuroImage* 46(4), 1004-1017. <https://doi.org/10.1016/j.neuroimage.2009.03.025>

Stephan, K. E., Penny, W. D., Moran, R. J., den Ouden, H. E. M., Daunizeau, J., Friston, K. J. (2010). Ten simple rules for dynamic causal modeling. *NeuroImage* 49(4), 3099-3109. <https://doi.org/10.1016/j.neuroimage.2009.11.015>

Thomas Yeo, B. T., Krienen, F. M., Sepulcre, J., Sabuncu, M. R., Lashkari, D., Hollinshead, M., et al. (2011). The organization of the human cerebral cortex estimated by intrinsic functional connectivity. *Journal of Neurophysiology* 106(3), 1125-1165. <https://doi.org/10.1152/jn.00338.2011>

Thulborn, K. R., Waterton, J. C., Matthews, P. M., Radda, G. K. (1982). Oxygenation dependence of the transverse relaxation time of water protons in whole blood at high field. *Biochimica et Biophysica Acta (BBA) - General Subjects* 714(2), 265-270. <https://doi.org/10.1016/0304-4165(82)90333-6>

Tian, Y., Margulies, D. S., Breakspear, M., Zalesky, A. (2020). Topographic organization of the human subcortex unveiled with functional connectivity gradients. *Nature Neuroscience* 23(11), 1421-1432. <https://doi.org/10.1038/s41593-020-00711-6>

Tierney, T. M., Alexander, N. A., Ashburner, J., Avila, N. L., Balbastre, Y., Barnes, G., et al. (2025). SPM 25: open source neuroimaging analysis software. *Journal of Open Source Software* 10(110), 8103. <https://doi.org/10.21105/joss.08103>

Turner, R., Bihan, D. L., Moonen, C. T. W., Despres, D., Frank, J. (1991). Echo‐planar time course MRI of cat brain oxygenation changes. *Magnetic Resonance in Medicine* 22(1), 159-166. <https://doi.org/10.1002/mrm.1910220117>

Tzourio-Mazoyer, N., Landeau, B., Papathanassiou, D., Crivello, F., Etard, O., Delcroix, N., et al. (2002). Automated Anatomical Labeling of Activations in SPM Using a Macroscopic Anatomical Parcellation of the MNI MRI Single-Subject Brain. *NeuroImage* 15(1), 273-289. <https://doi.org/10.1006/nimg.2001.0978>

Van Dijk, K. R. A., Sabuncu, M. R., Buckner, R. L. (2012). The influence of head motion on intrinsic functional connectivity MRI. *NeuroImage* 59(1), 431-438. <https://doi.org/10.1016/j.neuroimage.2011.07.044>

Van Essen, D. C., Glasser, M. F., Dierker, D. L., Harwell, J., Coalson, T. (2012). Parcellations and Hemispheric Asymmetries of Human Cerebral Cortex Analyzed on Surface-Based Atlases. *Cerebral Cortex* 22(10), 2241-2262. <https://doi.org/10.1093/cercor/bhr291>

Van Essen, D. C., Smith, S. M., Barch, D. M., Behrens, T. E. J., Yacoub, E., Ugurbil, K. (2013). The WU-Minn Human Connectome Project: An overview. *NeuroImage* 80, 62-79. <https://doi.org/10.1016/j.neuroimage.2013.05.041>

Van Essen, D. C. (2005). A Population-Average, Landmark- and Surface-based (PALS) atlas of human cerebral cortex. *NeuroImage* 28(3), 635-662. <https://doi.org/10.1016/j.neuroimage.2005.06.058>

von Economo, C., Koskinas, G., Triarhou, L. C. (2009). Cellular Structure of the Human Cerebral Cortex (1925 original; English translation edited by L. C. Triarhou). <https://doi.org/10.1159/isbn.978-3-8055-9062-4>

Whitfield-Gabrieli, S., Nieto-Castanon, A. (2012). Conn : A Functional Connectivity Toolbox for Correlated and Anticorrelated Brain Networks. *Brain Connectivity* 2(3), 125-141. <https://doi.org/10.1089/brain.2012.0073>

Woolrich, M. W., Ripley, B. D., Brady, M., Smith, S. M. (2001). Temporal Autocorrelation in Univariate Linear Modeling of FMRI Data. *NeuroImage* 14(6), 1370-1386. <https://doi.org/10.1006/nimg.2001.0931>

Worsley, K. J., Friston, K. J. (1995). Analysis of fMRI Time-Series Revisited: Again. *NeuroImage* 2(3), 173-181. <https://doi.org/10.1006/nimg.1995.1023>

Worsley, K. J., Liao, C. H., Aston, J., Petre, V., Duncan, G. H., Morales, F., et al. (2002). A General Statistical Analysis for fMRI Data. *NeuroImage* 15(1), 1-15. <https://doi.org/10.1006/nimg.2001.0933>

Yan (2010). DPARSF: a MATLAB toolbox for “pipeline” data analysis of resting-state fMRI. *Frontiers in System Neuroscience*. <https://doi.org/10.3389/fnsys.2010.00013>

Yarkoni, T., Poldrack, R. A., Nichols, T. E., Van Essen, D. C., Wager, T. D. (2011). Large-scale automated synthesis of human functional neuroimaging data. *Nature Methods* 8(8), 665-670. <https://doi.org/10.1038/nmeth.1635>

Zang, Y., Jiang, T., Lu, Y., He, Y., Tian, L. (2004). Regional homogeneity approach to fMRI data analysis. *NeuroImage* 22(1), 394-400. <https://doi.org/10.1016/j.neuroimage.2003.12.030>

Zang, Y., Yong, H., Chao-Zhe, Z., Qing-Jiu, C., Man-Qiu, S., Meng, L., et al. (2007). Altered baseline brain activity in children with ADHD revealed by resting-state functional MRI. *Brain and Development* 29(2), 83-91. <https://doi.org/10.1016/j.braindev.2006.07.002>

Zeidman, P., Jafarian, A., Corbin, N., Seghier, M. L., Razi, A., Price, C. J., et al. (2019a). A guide to group effective connectivity analysis, part 1: First level analysis with DCM for fMRI. *NeuroImage* 200, 174-190. <https://doi.org/10.1016/j.neuroimage.2019.06.031>

Zeidman, P., Jafarian, A., Seghier, M. L., Litvak, V., Cagnan, H., Price, C. J., et al. (2019b). A guide to group effective connectivity analysis, part 2: Second level analysis with PEB. *NeuroImage* 200, 12-25. <https://doi.org/10.1016/j.neuroimage.2019.06.032>

Zeidman, P., Friston, K., Parr, T. (2023). A primer on Variational Laplace (VL). *NeuroImage* 279, 120310. <https://doi.org/10.1016/j.neuroimage.2023.120310>
