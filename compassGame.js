
        // Swap two compass directions
        function swap(direction1, direction2) {

            let first = document.getElementById(direction1);
            let second = document.getElementById(direction2);

            let temp = first.textContent;

            first.textContent = second.textContent;
            second.textContent = temp;
        }

        // Restart the game
        function restart() {

            // Clear all direction letters
            document.getElementById("top").textContent = "";
            document.getElementById("left").textContent = "";
            document.getElementById("right").textContent = "";
            document.getElementById("bottom").textContent = "";

            // Clear input boxes
            document.getElementById("topInput").value = "";
            document.getElementById("leftInput").value = "";
            document.getElementById("rightInput").value = "";
            document.getElementById("bottomInput").value = "";

            // Enable input boxes
            document.getElementById("topInput").disabled = false;
            document.getElementById("leftInput").disabled = false;
            document.getElementById("rightInput").disabled = false;
            document.getElementById("bottomInput").disabled = false;

            // Enable Update button
            document.getElementById("updateButton").disabled = false;
        }

        // Update compass directions
        function updateCompass() {

            let top = document.getElementById("topInput").value.toUpperCase();
            let left = document.getElementById("leftInput").value.toUpperCase();
            let right = document.getElementById("rightInput").value.toUpperCase();
            let bottom = document.getElementById("bottomInput").value.toUpperCase();

            // Copy input values to compass
            document.getElementById("top").textContent = top;
            document.getElementById("left").textContent = left;
            document.getElementById("right").textContent = right;
            document.getElementById("bottom").textContent = bottom;

            // Disable input boxes
            document.getElementById("topInput").disabled = true;
            document.getElementById("leftInput").disabled = true;
            document.getElementById("rightInput").disabled = true;
            document.getElementById("bottomInput").disabled = true;

            // Disable Update button
            document.getElementById("updateButton").disabled = true;
        }