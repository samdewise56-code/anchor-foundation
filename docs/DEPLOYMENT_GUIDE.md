# GitHub Pages deployment

1. Create or select a GitHub repository for the foundation website.
2. Copy or push this project to the repository root. Do not add a `CNAME` file until the real domain is approved.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, then select the publishing branch and `/ (root)` directory.
5. Open the generated GitHub Pages URL and check every page, image, navigation link and mobile layout.
6. Purchase/select the approved custom domain and configure DNS with the registrar's required records.
7. Add the real domain to GitHub Pages and enable HTTPS after DNS resolves.
8. Replace `your-domain.example` in `sitemap.xml` and `robots.txt`, then update canonical/Open Graph metadata once the production domain is known.
9. Future updates can be committed to the publishing branch; verify the Pages build after each update.

The relative asset paths work at both a repository subpath and a custom domain. `.nojekyll` is included. No public deployment has been performed from this workspace.
