function getValue(id) {
    return document.getElementById(id).value.trim();
}

function generateReadme() {
    const name = getValue("name") || "Your Name";
    const role = getValue("role") || "Your Role";
    const about = getValue("about") || "Write something about yourself here.";
    const skills = getValue("skills") || "HTML, CSS, JavaScript";
    const learning = getValue("learning") || "New technologies";
    const github = getValue("github") || "your-github-username";
    const linkedin = getValue("linkedin");
    const portfolio = getValue("portfolio");

    const skillList = skills
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill.length > 0)
        .map(skill => `- ${skill}`)
        .join("\n");

    let linksSection = "";

    if (github) {
        linksSection += `- GitHub: https://github.com/${github}\n`;
    }

    if (linkedin) {
        linksSection += `- LinkedIn: ${linkedin}\n`;
    }

    if (portfolio) {
        linksSection += `- Portfolio: ${portfolio}\n`;
    }

    const readme = `# Hi, I'm ${name}

## ${role}

${about}

## Skills

${skillList}

## Currently Learning

${learning}

## Connect With Me

${linksSection}

## GitHub Stats

![${github}'s GitHub stats](https://github-readme-stats.vercel.app/api?username=${github}&show_icons=true)

## Top Languages

![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=${github}&layout=compact)
`;

    document.getElementById("output").value = readme;
}

function copyReadme() {
    const output = document.getElementById("output");

    if (!output.value.trim()) {
        alert("Generate a README first.");
        return;
    }

    output.select();
    document.execCommand("copy");
    alert("Markdown copied to clipboard.");
}

function clearForm() {
    const inputs = document.querySelectorAll("input, textarea");

    inputs.forEach(input => {
        input.value = "";
    });

    document.getElementById("output").value = "";
}