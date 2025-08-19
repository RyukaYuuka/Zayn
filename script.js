document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM fully loaded - script connected");
    
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const questionPage = document.getElementById('questionPage');
    const yesPage = document.getElementById('yesPage');
    const noPage = document.getElementById('noPage');

    console.log("Elements:", {yesBtn, noBtn, questionPage, yesPage, noPage});

    if (yesBtn && noBtn && questionPage && yesPage && noPage) {
        console.log("All elements found");
        
        yesBtn.addEventListener('click', function() {
            console.log("Yes button clicked - before change");
            questionPage.classList.add('hidden');
            yesPage.classList.remove('hidden');
            console.log("Yes button clicked - after change");
        });
        
        noBtn.addEventListener('click', function() {
            console.log("No button clicked - before change");
            questionPage.classList.add('hidden');
            noPage.classList.remove('hidden');
            console.log("No button clicked - after change");
        });
    } else {
        console.error("Some elements missing:", {
            yesBtn: !!yesBtn,
            noBtn: !!noBtn,
            questionPage: !!questionPage,
            yesPage: !!yesPage,
            noPage: !!noPage
        });
    }
});