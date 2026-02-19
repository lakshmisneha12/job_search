async function searchJobs() {
    const keyword = document.getElementById("keyword").value;
    const resultsDiv = document.getElementById("results");

    if (!keyword) {
        resultsDiv.innerHTML = "<p style='color:red;'>Enter job title!</p>";
        return;
    }

    const url = `https://remotive.com/api/remote-jobs?search=${keyword}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.jobs.length > 0) {
            resultsDiv.innerHTML = "";

            data.jobs.slice(0,5).forEach(job => {
                resultsDiv.innerHTML += `
                    <div class="job-card">
                        <h3>${job.title}</h3>
                        <p><strong>Company:</strong> ${job.company_name}</p>
                        <p><strong>Category:</strong> ${job.category}</p>
                        <a href="${job.url}" target="_blank">Apply Now</a>
                    </div>
                `;
            });
        } else {
            resultsDiv.innerHTML = "<p style='color:red;'>No jobs found ❌</p>";
        }

    } catch (error) {
        resultsDiv.innerHTML = "<p style='color:red;'>API Error!</p>";
    }
}