# Portfolio

## Run locally (Node 20+)
    npm install
    npm run dev      # open the URL shown (usually http://localhost:5173)
    npm run build    # production build in dist/
    npm run preview

## Deploy
1. Create an empty GitHub repo, then in this folder:
       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin <your repo URL>
       git push -u origin main
2. On vercel.com: Add New > Project > import the repo. Preset: Vite, build: npm run build, output: dist. Deploy.
3. Later pushes redeploy automatically.

## Update content (edit src/data only)
- New project: copy an object in projects.js and change its fields.
- New certificate: add { title, issuer, url, highlight? } to certificates.js.
- New achievement: add { title, note, url } to achievements.js.
- Skills, links, about text, email: skills.js, socialLinks.js, personalInfo.js.
- Resume: save it as public/resume.pdf.
- Drive files must be shared as "Anyone with the link" for previews and buttons to work for visitors.
