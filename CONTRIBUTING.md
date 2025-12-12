# Contributing to clibuild

Thank you for your interest in contributing to `clibuild`! We welcome all contributions, big or small. By contributing, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## How to Contribute

To contribute to `clibuild`, please follow these steps:

1.  **Fork the Repository:** Start by forking the `clibuild` repository to your GitHub account.

2.  **Clone Your Fork:** Clone your forked repository to your local machine:

    ```bash
    git clone https://github.com/your-username/clibuild.git
    cd clibuild
    ```

    (Replace `your-username` with your actual GitHub username.)

3.  **Install Dependencies:** Install the project dependencies using npm:

    ```bash
    npm install
    ```

4.  **Create a New Branch:** Before making any changes, create a new branch for your contribution:

    ```bash
    git checkout -b feature/your-feature-name
    # or
    git checkout -b bugfix/issue-description
    ```

5.  **Make Your Changes:** Implement your feature or bug fix. Please adhere to the existing coding style and conventions.

6.  **Run Tests:** Ensure your changes haven't introduced any regressions and that existing tests pass. Also, add new tests for your changes, if applicable.

    ```bash
    npm test
    ```

7.  **Lint and Format Your Code:** Before committing, lint and format your code to ensure it meets the project's standards:

    ```bash
    npm run check:fix
    ```

8.  **Commit Your Changes:** Commit your changes with a clear and concise commit message. Follow conventional commit guidelines if applicable (e.g., `feat: Add new feature`, `fix: Resolve bug in X`).

    ```bash
    git commit -m "feat: Add brief description of your feature"
    ```

9.  **Push to Your Fork:** Push your changes to your forked repository on GitHub:

    ```bash
    git push origin feature/your-feature-name
    ```

10. **Open a Pull Request (PR):**
    - Go to the original `clibuild` repository on GitHub.
    - You should see a prompt to open a new Pull Request from your recently pushed branch.
    - Provide a descriptive title and detailed description of your changes in the PR template.
    - Reference any related issues (e.g., `Fixes #123`, `Closes #456`).

## Reporting Issues

If you encounter a bug or have a feature request, please [open an issue](https://github.com/your-username/clibuild/issues/new/choose) on our GitHub repository. We have templates available for bug reports and feature requests to help you provide all necessary information.
(Replace `your-username` with your actual GitHub username.)

## Code of Conduct

Please review our [Code of Conduct](CODE_OF_CONDUCT.md) to understand the standards of behavior we expect from our community members.

Thank you for contributing!
