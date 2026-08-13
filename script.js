function createWorkouts() {
    let part1 = document.getElementById("part1").value;
    let part2 = document.getElementById("part2").value;
    let part3 = document.getElementById("part3").value;
    let part4 = document.getElementById("part4").value;
    let part5 = document.getElementById("part5").value;

    if (part1 == "" || part2 == "" || part3 == "" || part4 == "" || part5 == "") {
        document.getElementById("error").innerHTML = "Please enter all 5 body parts.";
        return;
    }

    document.getElementById("error").innerHTML = "";
    let list = document.getElementById("bodyParts");
    list.innerHTML = "";

    list.innerHTML += `<div class="body-part"><h3>${part1}</h3><button onclick="showWorkout('${part1}')">Workout</button></div>`;
    list.innerHTML += `<div class="body-part"><h3>${part2}</h3><button onclick="showWorkout('${part2}')">Workout</button></div>`;
    list.innerHTML += `<div class="body-part"><h3>${part3}</h3><button onclick="showWorkout('${part3}')">Workout</button></div>`;
    list.innerHTML += `<div class="body-part"><h3>${part4}</h3><button onclick="showWorkout('${part4}')">Workout</button></div>`;
    list.innerHTML += `<div class="body-part"><h3>${part5}</h3><button onclick="showWorkout('${part5}')">Workout</button></div>`;
}

function showWorkout(bodyPart) {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("workout").classList.remove("hidden");
    document.getElementById("title").innerHTML = bodyPart + " Workout";
    document.getElementById("description").innerHTML = "Here is a beginner workout for your " + bodyPart + ".";
    let exercises = document.getElementById("exercises");

    if (bodyPart.toLowerCase() == "chest") {
        exercises.innerHTML = `
        <div class="exercise"><h3>Push Ups</h3><p><b>3 sets of 10 reps</b></p><p>Keep your body straight and slowly lower your chest to the floor.</p></div>
        <div class="exercise"><h3>Chest Press</h3><p><b>3 sets of 12 reps</b></p><p>Push the weights away from your chest and slowly bring them back.</p></div>
        <div class="exercise"><h3>Incline Push Ups</h3><p><b>3 sets of 10 reps</b></p><p>Put your hands on a raised surface and do a push up.</p></div>
        <div class="exercise"><h3>Chest Fly</h3><p><b>3 sets of 12 reps</b></p><p>Slowly bring your arms together while keeping your elbows slightly bent.</p></div>`;
    } else if (bodyPart.toLowerCase() == "back") {
        exercises.innerHTML = `
        <div class="exercise"><h3>Dumbbell Rows</h3><p><b>3 sets of 12 reps</b></p><p>Pull the weight toward your body while keeping your back straight.</p></div>
        <div class="exercise"><h3>Lat Pulldowns</h3><p><b>3 sets of 10 reps</b></p><p>Pull the bar toward your chest and slowly let it go back up.</p></div>
        <div class="exercise"><h3>Superman</h3><p><b>3 sets of 12 reps</b></p><p>Lie on your stomach and lift your arms and legs off the ground.</p></div>
        <div class="exercise"><h3>Reverse Fly</h3><p><b>3 sets of 12 reps</b></p><p>Move your arms outward while keeping your back straight.</p></div>`;
    } else if (bodyPart.toLowerCase() == "legs") {
        exercises.innerHTML = `
        <div class="exercise"><h3>Squats</h3><p><b>3 sets of 15 reps</b></p><p>Lower your body like you are sitting in a chair and stand back up.</p></div>
        <div class="exercise"><h3>Lunges</h3><p><b>3 sets of 10 each leg</b></p><p>Step forward and lower your body before pushing yourself back up.</p></div>
        <div class="exercise"><h3>Glute Bridges</h3><p><b>3 sets of 15 reps</b></p><p>Lie on your back and raise your hips while squeezing your glutes.</p></div>
        <div class="exercise"><h3>Calf Raises</h3><p><b>3 sets of 20 reps</b></p><p>Raise your heels off the ground and slowly lower them.</p></div>`;
    } else if (bodyPart.toLowerCase() == "shoulders") {
        exercises.innerHTML = `
        <div class="exercise"><h3>Shoulder Press</h3><p><b>3 sets of 10 reps</b></p><p>Press the weights from your shoulders to above your head.</p></div>
        <div class="exercise"><h3>Lateral Raises</h3><p><b>3 sets of 12 reps</b></p><p>Raise your arms out to your sides until they reach shoulder height.</p></div>
        <div class="exercise"><h3>Front Raises</h3><p><b>3 sets of 12 reps</b></p><p>Raise the weights straight in front of you to shoulder height.</p></div>
        <div class="exercise"><h3>Arm Circles</h3><p><b>3 sets of 30 seconds</b></p><p>Move your arms in circles for 30 seconds.</p></div>`;
    } else if (bodyPart.toLowerCase() == "arms") {
        exercises.innerHTML = `
        <div class="exercise"><h3>Bicep Curls</h3><p><b>3 sets of 12 reps</b></p><p>Keep your elbows close to your body and curl the weights up.</p></div>
        <div class="exercise"><h3>Tricep Dips</h3><p><b>3 sets of 10 reps</b></p><p>Use a sturdy chair and slowly lower yourself before pushing back up.</p></div>
        <div class="exercise"><h3>Hammer Curls</h3><p><b>3 sets of 12 reps</b></p><p>Keep your palms facing each other while curling the weights.</p></div>
        <div class="exercise"><h3>Close Grip Push Ups</h3><p><b>3 sets of 8 reps</b></p><p>Keep your hands closer together while doing a push up.</p></div>`;
    } else if (bodyPart.toLowerCase() == "core" || bodyPart.toLowerCase() == "abs") {
        exercises.innerHTML = `
        <div class="exercise"><h3>Crunches</h3><p><b>3 sets of 15 reps</b></p><p>Lift your shoulders toward your knees while keeping your neck relaxed.</p></div>
        <div class="exercise"><h3>Plank</h3><p><b>3 sets of 30 seconds</b></p><p>Keep your body straight and tighten your stomach.</p></div>
        <div class="exercise"><h3>Russian Twists</h3><p><b>3 sets of 20 reps</b></p><p>Rotate your body from side to side while keeping your core tight.</p></div>
        <div class="exercise"><h3>Leg Raises</h3><p><b>3 sets of 10 reps</b></p><p>Lie on your back and slowly raise and lower your legs.</p></div>`;
    } else {
        exercises.innerHTML = `
        <div class="exercise"><h3>Workout Not Found</h3><p>We do not have a specific workout for this body part yet.</p><p>Try Chest, Back, Legs, Shoulders, Arms, or Core.</p></div>`;
    }
}

function goBack() {
    document.getElementById("workout").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
}