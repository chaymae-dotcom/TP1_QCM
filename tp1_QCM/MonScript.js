 // fonction pour montrer les questions
    function initialiQCM(){
        document.getElementById('questions').style.display='block'
    }
    // fonction pour montrer toutes les questions et reponses
    function afficherCorrige(){
        let text ='<h2> questions et réponses</h2>';
        let qs = document.querySelectorAll('.question');
        qs.forEach((q,i) =>{
            let question =q.querySelector('p').textContent;
            let correct = q.getAttribute('data-correct').split(',');
            text += '<p><strong>'+ (i+1) + '.' + question + '<strong></p>';
            let inputs =q.querySelectorAll('input');
            inputs.forEach(inp =>{
                let val = inp.value;
                let style = correct.includes(val) ? 'color:green;text-decoration:inderline;':'';
                text += '<p style= "' + style +'">' + val + '</p>';
            });    
        });
        let win =window.open('','_blank');
        win.document.write(text);
    }


