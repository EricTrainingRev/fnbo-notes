# Git
Git is a version control software that allows us to create snapshots of our work for backups, tracking work, anything that we might need records for.

## Check that Git works
In any terminal (cmd, powershell, git bash, homebrew, etc) type the following command:
```bash
git --version
```
if Git is installed you should see a message like this:
```
git version 2.51.0.windows.2
```
If you have a typo in your text you will see an error message:
```bash
gitt --version
```
```
bash: gitt: command not found
```
if you spelled everything correctly, then the software is probably not installed on your computer

## Create a local git repository
To create your local git repository and start creating snapshots of your work use git init command
```bash
git init
```

## Check the status of the repository
```
git status

On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)        notes.md

nothing added to commit but untracked files present (use "git add" to track)
```
-`on branch main`: this tells us what collection of commits (the snapshots being saved) we are working with
- `no commits yet`: this tells us nothing is currently being tracked for the next snap shot
- `untracked files`: these are the files detected by git but not currently being tracked
-`nothing added to commit...`: there are currently no files that we can create a snapshot (commit) for

## Add work
When we are ready to tell Git that a file has changes that need to be committed we use the add command
```bash
git add fileName.extension
```
the add command allows you to provide multiple files
```bash
git add fileOne fileTwo etc
```
if you have  many files that you need to add and it would be a pain to type them all out you can use a . to indicate all files that can be added should be added
```bash
git add .
```

## Commit work
To actually create the snapshot of our work we need to use the commit command. All commits require a message to go along with them, when using the terminal to make our commits we can add the -m flag and provide a message
```bash
git commit -m "your message goes here"
```
It is good to keep your commit messages short and to the point

# Simple git workflow
Step 1: add work to staging
```bash
git add .
```
step 2: commit work
```bash
git commit -m "message goes here, keep it simple and to the point"
```

# Change editor for commit messages
If you want to make sure that VSC opens the commit message when you forget the -m flag you can run this command:
```bash
git config --global core.editor "code --wait"
```
This tell git to pause until you make your commit message in VSC, then it continues operations. The `--global` flag tells git to use this setting for all repositories on your computer

# Update your name and email for git
```bash
git config --global user.name "John Doe"
git config --global user.email johndoe@example.com
```
Git wants a name and email to provide information about who did the work being committed and eventually pushed into a remote repository

# Get previous version of a file
If you ever want to get a previous version of a file you can use the restore command. For this to work you also need at least part of the id of the commit that has the version of the file you want to revert to
- step 1: figure out the id of the commit to use with your revert command:
```bash
git log --oneline
```
```
88a5ea3 (HEAD -> main) adding content to the home page
5310660 adding example html file and updating notes
f9a52c5 adding add and commit notes for git
80cf5b7 adding initial git notes
```
- step 2: use the restore command with the id to revert your file's current state to the old version
```bash
git restore --source 5310660 fileName.extension
```