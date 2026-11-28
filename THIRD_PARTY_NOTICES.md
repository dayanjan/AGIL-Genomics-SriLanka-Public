# Third-party data notices

The course's own materials are licensed CC BY-NC 4.0 (see `LICENSE`). The notebooks also ship small files of **public data** from other sources. Those files keep their original terms, summarised below. Each chapter's `talktorial/data/MANIFEST.json` lists the exact records, the retrieval date and a sha256 checksum for every file.

## NCBI (RefSeq and ClinVar records)

Chapter 4 uses RefSeq protein and mRNA records (for example `NP_000509.1` and `NM_000518.5`) and two ClinVar records (`VCV000015161`, `VCV000015447`), retrieved from the National Center for Biotechnology Information (NCBI) on 27 November 2026.

NCBI's policy on molecular data says: "NCBI itself places no restrictions on the use or distribution of the data contained therein." It also notes that "some submitters of the original data (or the country of origin of such data) may claim patent, copyright, or other intellectual property rights". Source: NCBI Website and Data Usage Policies and Disclaimers, <https://www.ncbi.nlm.nih.gov/home/about/policies/>.

ClinVar records are used here for teaching only. They are not to be used for diagnosis or treatment.

## UniProt (the Chapter 4 BLAST teaching database)

`chapters/cg-04/talktorial/data/cg04_teachdb.fasta` contains protein sequences from UniProtKB/Swiss-Prot, retrieved through rest.uniprot.org on 27 November 2026.

UniProt states: "We have chosen to apply the Creative Commons Attribution 4.0 International (CC BY 4.0) License to all copyrightable parts of our databases." Source: UniProt, License & disclaimer, <https://www.uniprot.org/help/license>. UniProt also states that "Any medical or genetic information is provided for research, educational and informational purposes only."

Attribution: data from UniProtKB/Swiss-Prot, The UniProt Consortium, <https://www.uniprot.org>, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The file is a selection from UniProt release 2026_04: all 1,201 reviewed globin-family proteins, plus 800 reviewed human proteins from other families as decoys. The sequences are unchanged.

## Software

The notebooks use Biopython, NumPy, Matplotlib and NCBI BLAST+, which are installed separately under their own licences and are not redistributed here.
