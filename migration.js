async function getAccessToken() {
    const response = await fetch(
        "https://figlearningoemsandbox.docebosaas.com/oauth2/token",
        {
        method: "POST",
        body: new URLSearchParams({
            grant_type: "password",
            client_id: process.env.CLIENT_ID,
            client_secret: process.env.CLIENT_SECRET,
            username: process.env.DOCEBO_USERNAME,
            password: process.env.DOCEBO_PASSWORD,
            scope: "api"
        })
        }
    );

    if (!response.ok) {
        throw new Error(`Token request failed: ${response.status}`);
    }

    const data = await response.json();

    console.log(data)

    return data.access_token;
}

async function createCatalogs() {
    const token = await getAccessToken();

    const response = await fetch(
        "https://figlearningoemsandbox.docebosaas.com/learn/v1/catalog/batch",
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                items: [
                    {
                        code: "CSS",
                        name: "SkillStorm",
                        description: "SkillStorm LearnTrack to Docebo Migrated Courses"
                    }
                ]
            })
        }
    );

    const data = await response.text();

    if (!response.ok) {
        throw new Error(`Catalog creation failed: ${response.status}`);
    }

    return "data";
}

async function main() {

    await createCatalogs();
}

main();