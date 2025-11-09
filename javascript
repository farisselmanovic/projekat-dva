<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>History of 3D Computer Graphics</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            background-image: url('https://blenderartists.org/uploads/default/optimized/4X/4/e/1/4e12a12c51855d13e58b86d8a86cba2a040140fc_2_690x453.jpeg');
            background-attachment: fixed;
            background-position: center;
            background-repeat: no-repeat;
            background-size: cover;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #f0f0f0;
        }
        
        header {
            background: #141428;
            padding: 24px 0;
            text-align: center;
        }
        
        h1 {
            font-size: 40px;
            color: #4fc3f7;
        }
        
        .section {
            background: #1e1e3c;
            margin: 32px auto;
            padding: 40px;
            border-radius: 0;
            max-width: 500px;
        }
        
        h2 {
            color: #4fc3f7;
            margin-bottom: 24px;
            font-size: 30px;
            border-bottom: 2px solid #4fc3f7;
        }
        
        p {
            font-size: 20px;
        }
        
        footer {
            background: #141428;
            text-align: center;
            padding: 30px;
            margin-top: 3rem;
        }

       .signup-form {
    background: #1e1e3c;
    margin: 32px auto;
    padding: 40px;
    max-width: 500px;
}

.form-group {
    margin-bottom: 20px;
}



.form-group input {
    width: 100%;
    padding: 12px;
    background: #2a2a4a;
    border: 2px solid #4fc3f7;
    color: #f0f0f0;
    font-size: 16px;
   
}

.form-group input.invalid {
    border-color: #f44336;
    background: #3a2a2a;
}

#signupButton {
    background: #4fc3f7;
    color: #141428;

    padding: 12px 30px;
    font-size: 18px;
    cursor: pointer;
}





    </style>
</head>
<body>
    
    <header>
        <h1>History of 3D Computer Graphics</h1>
    </header>
 
    <main>
        <section class="section">
            <h2>Early Beginnings (1960s)</h2>
            <p>The origins of 3D computer graphics can be traced back to the early 1960s when researchers began exploring ways to represent three-dimensional objects on two-dimensional displays. Ivan Sutherland's Sketchpad, developed in 1963, is widely considered the breakthrough that laid the foundation for interactive computer graphics.</p>
            <p>During this period, most 3D graphics were created using vector displays, which could draw lines and simple shapes but couldn't render solid surfaces. The computational power required for complex 3D rendering was immense, limiting these techniques to research laboratories and specialized applications.</p>
            <p>Notable developments included early hidden-surface algorithms and the first attempts at computer animation. These pioneering efforts established the mathematical foundations that would later enable the 3D graphics revolution.</p>
        </section>
        
        <section class="section">
            <h2>The Wireframe Era (1970s)</h2>
            <p>The 1970s saw the rise of wireframe modeling, where 3D objects were represented by their edges and vertices without solid surfaces. This approach was computationally efficient and became popular in computer-aided design (CAD) systems and early flight simulators.</p>
            <p>Ed Catmull (who would later co-found Pixar) made significant contributions during this era, developing techniques for texture mapping and z-buffering. The 1973 film "Westworld" featured the first use of 3D computer graphics in a major motion picture, showing a pixelated view from a robot's perspective.</p>
            <p>By the end of the decade, researchers had developed more sophisticated rendering techniques, including the first implementations of ray tracing and the beginnings of surface rendering, setting the stage for the next major evolution in 3D graphics.</p>
        </section>
        
        <section class="section">
            <h2>The Polygon Revolution (1980s)</h2>
            <p>The 1980s marked a turning point with the widespread adoption of polygonal modeling. Instead of representing objects with lines, 3D models were constructed from flat polygonal surfaces (typically triangles or quadrilaterals) that could be rendered as solid shapes.</p>
            <p>This decade saw the release of the first consumer 3D graphics hardware and the establishment of companies that would shape the industry, including Silicon Graphics (SGI) and Pixar. The 1982 film "Tron" showcased the potential of 3D computer graphics in entertainment, featuring extensive use of computer-generated imagery.</p>
            <p>Key technical advances included the development of the RenderMan shading language, the proliferation of texture mapping, and improvements in lighting models that made computer-generated images increasingly realistic.</p>
        </section>
        
        <section class="section">
            <h2>Modern Rendering (1990s-Present)</h2>
            <p>The 1990s brought 3D graphics to the masses through video games and personal computers. The release of consumer 3D graphics cards like the 3dfx Voodoo in 1996 made real-time 3D rendering accessible to home users, revolutionizing gaming and multimedia applications.</p>
            <p>This era saw the development of programmable shaders, which gave artists and developers unprecedented control over the rendering process. Films like "Toy Story" (1995) demonstrated that fully computer-animated feature films were commercially viable, while real-time graphics in games progressed at an astonishing rate.</p>
            <p>In recent years, advances in hardware-accelerated ray tracing, global illumination, and physically based rendering have brought cinematic-quality graphics to real-time applications. The emergence of real-time path tracing and AI-accelerated rendering techniques continues to push the boundaries of what's possible in 3D computer graphics.</p>
        </section>

      
        <section class="signup-form">
            <h2>Join Our Graphics Community</h2>
            <div class="form-group">
                <label for="firstName">First Name:</label>
                <input type="text" id="firstName" placeholder="Enter your first name">
            </div>
            <div class="form-group">
                <label for="lastName">Last Name:</label>
                <input type="text" id="lastName" placeholder="Enter your last name">
            </div>
            <div class="form-group">
                <label for="birthYear">Birth Year:</label>
                <input type="number" id="birthYear" placeholder="Enter your birth year" min="1909" max="2025">
            </div>
            <button id="signupButton" disabled>Sign Up</button>
        </section>
    </main>
    
    <footer>
        <p>Explore the fascinating evolution of 3D computer graphics</p>
    </footer>
<script>

const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const birthYearInput = document.getElementById('birthYear');
const signupButton = document.getElementById('signupButton');




function validateBirthYear() {
    const year = parseInt(birthYearInput.value);
    if (isNaN(year) || year < 1909 || year > 2025) {
        birthYearInput.classList.add('invalid');
        return false;
    } else {
        birthYearInput.classList.remove('invalid');
        return true;
    }
}


function checkFormCompletion() {
    const isFirstNameFilled = firstNameInput.value.trim() !== '';
    const isLastNameFilled = lastNameInput.value.trim() !== '';
    const isBirthYearValid = validateBirthYear() && birthYearInput.value.trim() !== '';
    
   
    signupButton.disabled = !(isFirstNameFilled && isLastNameFilled && isBirthYearValid);
}


function clearForm() {
    firstNameInput.value = '';
    lastNameInput.value = '';
    birthYearInput.value = '';
    birthYearInput.classList.remove('invalid');
    signupButton.disabled = true;
}


firstNameInput.addEventListener('input', checkFormCompletion);
lastNameInput.addEventListener('input', checkFormCompletion);
birthYearInput.addEventListener('input', checkFormCompletion);


signupButton.addEventListener('click', function() {
  
    clearForm();
});

</script>
</body>
</html>
