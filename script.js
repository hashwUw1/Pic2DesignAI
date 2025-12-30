let credits = 1; // starting free daily credit

function showUpload() {
    document.getElementById('upload').scrollIntoView({behavior: "smooth"});
}

function generateDesign() {
    if (credits <= 0) {
        alert("No credits left! Buy 5 credits for $10 or wait for your daily free credit.");
        return;
    }

    const fileInput = document.getElementById('photoInput');
    if (!fileInput.files[0]) {
        alert("Please upload a photo first.");
        return;
    }

    // Reduce credit
    credits--;
    document.getElementById('creditInfo').innerText = `Credits Remaining: ${credits}`;

    // Simulate AI design generation
    const reader = new FileReader();
    reader.onload = function(e) {
        const designDiv = document.getElementById('designResult');
        designDiv.innerHTML = `<h3>Generated Design Preview</h3>
                               <img src="${e.target.result}" alt="Design" style="max-width:100%; border: 2px solid #4a90e2; border-radius:10px;">`;
    };
    reader.readAsDataURL(fileInput.files[0]);
}

function buyCredits() {
    // Placeholder for payment integration
    credits += 5;
    alert("Purchase successful! 5 credits added.");
    document.getElementById('creditInfo').innerText = `Credits Remaining: ${credits}`;
}
