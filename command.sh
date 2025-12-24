#!/bin/bash

# REPO_URL https://github.com/<j-j-j-github>/my-propeller-app

npx create-react-app my-propeller-app
cd my-propeller-app
git init
git add .
git commit -m "Initial commit"
gh repo create my-propeller-app --public --source=. --remote=origin --push
git checkout -b update_logo
curl -o src/logo.svg https://www.propelleraero.com/wp-content/uploads/2021/05/Vector.svg
sed -i 's|https://reactjs.org|https://www.propelleraero.com/dirtmate/|g' src/App.js
git add .
git commit -m "Update logo and link"
git push origin update_logo
gh pr create --title "Update Logo" --body "Task completion" --base master --head update_logo
gh pr merge --merge --delete-branch