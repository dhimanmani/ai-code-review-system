# AI-Powered Java Code Review System

This project implements an AI-powered code review system for Java code using pre-trained and fine-tuned models from Hugging Face. The system uses a two-stage approach:

1. **Bug Detection**: Uses fine-tuned CodeBERT to identify potential bugs in Java code
2. **Bug Fixing**: Uses fine-tuned CodeT5 to suggest fixes for identified bugs

## Project Structure

```
.
├── data/
│   └── javacode.json         # Training data for the models
├── models/
│   ├── codebert_model/       # Fine-tuned CodeBERT model
│   └── codet5_model/         # Fine-tuned CodeT5 model
├── integrated_review.py      # Main code review system
├── test.java                 # Sample Java file for testing
├── requirements.txt          # Python dependencies
└── README.md                 # This file
```

## Setup

1. Create a virtual environment:
```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

## Usage

The system provides an integrated code review functionality through the `integrated_review.py` script. To review a Java file:

```bash
python integrated_review.py
```

By default, it will review `test.java`. To review a different file, modify the `java_file` variable in the script.

### Review Output

The review system provides:
- Bug detection with confidence score
- Suggested fixes (if bugs are found)
- Diff between original and fixed code
- Review comments

## Models

The system uses two fine-tuned models:

1. **CodeBERT**: Fine-tuned for bug detection in Java code
2. **CodeT5**: Fine-tuned for generating bug fixes

Both models are stored in the `models/` directory and are loaded automatically by the review system.

## Requirements

- Python 3.8+
- PyTorch 2.0.0+
- Transformers 4.28.1+
- Other dependencies listed in requirements.txt

## Note

The models have been trained on a specific dataset of Java code bugs and fixes. While they perform well on common Java bugs, they may not catch all possible issues. Always review the suggested fixes carefully before applying them. 