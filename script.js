document.addEventListener('DOMContentLoaded', () => {
    
    // --- Theme Switcher Logic ---
    const themeSwitch = document.getElementById('onoff');

    themeSwitch.addEventListener('change', () => {
        document.body.classList.toggle('light-mode');
    });
    // --- End of Theme Switcher Logic ---
    
    // Get references to all the HTML elements we'll need
    const temperatureInput = document.getElementById('temperature-input');
    const unitButtons = document.querySelectorAll('.unit-btn');
    const celsiusResult = document.getElementById('celsius-result');
    const fahrenheitResult = document.getElementById('fahrenheit-result');
    const kelvinResult = document.getElementById('kelvin-result');

    let currentUnit = 'C'; // Default unit is Celsius

    // Function to handle unit button clicks
    unitButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from all buttons
            unitButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' class to the clicked button
            button.classList.add('active');
            // Update the current unit
            currentUnit = button.getAttribute('data-unit');
            // Re-run the conversion with the new unit
            convertTemperature();
        });
    });

    // Add an event listener to the input field to convert on every key press
    temperatureInput.addEventListener('input', convertTemperature);

    // The main conversion function
    function convertTemperature() {
        const inputValue = parseFloat(temperatureInput.value);

        // If the input is not a number, reset the results
        if (isNaN(inputValue)) {
            celsiusResult.textContent = '--';
            fahrenheitResult.textContent = '--';
            kelvinResult.textContent = '--';
            return;
        }

        let celsius, fahrenheit, kelvin;

        // Calculate all three values based on the current input unit
        switch (currentUnit) {
            case 'C':
                celsius = inputValue;
                fahrenheit = (celsius * 9/5) + 32;
                kelvin = celsius + 273.15;
                break;
            case 'F':
                fahrenheit = inputValue;
                celsius = (fahrenheit - 32) * 5/9;
                kelvin = celsius + 273.15;
                break;
            case 'K':
                kelvin = inputValue;
                celsius = kelvin - 273.15;
                fahrenheit = (celsius * 9/5) + 32;
                break;
        }

        // Update the display with the calculated values, rounded to 2 decimal places
        celsiusResult.textContent = `${celsius.toFixed(2)}°`;
        fahrenheitResult.textContent = `${fahrenheit.toFixed(2)}°`;
        kelvinResult.textContent = `${kelvin.toFixed(2)}`;
    }
});