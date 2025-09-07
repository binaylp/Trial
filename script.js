document.addEventListener('DOMContentLoaded', function () {
    // DOM Elements
    const form = document.getElementById('mortgage-form');
    const repaymentTypeRadios = document.querySelectorAll('input[name="repayment-type"]');
    const ioTermContainer = document.getElementById('interest-only-term-container');
    const ioTermInput = document.getElementById('interest-only-term');
    const resultsCard = document.getElementById('results-card');
    const monthlyRepaymentEl = document.getElementById('monthly-repayment');
    const repaymentPeriodEl = document.getElementById('repayment-period');
    const totalPrincipalEl = document.getElementById('total-principal');
    const totalInterestEl = document.getElementById('total-interest');
    const chartCanvas = document.getElementById('repayment-chart');
    let repaymentChart;

    // --- Event Listeners ---

    // Handle repayment type change
    repaymentTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'io') {
                ioTermContainer.classList.add('show');
                ioTermInput.required = true;
            } else {
                ioTermContainer.classList.remove('show');
                ioTermInput.required = false;
            }
        });
    });

    // Handle form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        calculateAndDisplay();
    });

    // Add real-time calculation on input change
    const inputs = form.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (form.checkValidity()) {
                calculateAndDisplay();
            }
        });
    });

    // --- Calculation Logic ---
    function calculateAndDisplay() {
        // Get user inputs
        const loanAmount = parseFloat(document.getElementById('loan-amount').value);
        const annualInterestRate = parseFloat(document.getElementById('interest-rate').value);
        const loanTermYears = parseInt(document.getElementById('loan-term').value);
        const repaymentType = document.querySelector('input[name="repayment-type"]:checked').value;
        const ioTermYears = parseInt(ioTermInput.value) || 0;

        // Validate inputs
        if (isNaN(loanAmount) || isNaN(annualInterestRate) || isNaN(loanTermYears)) {
            // Simple validation, can be enhanced with custom messages
            return;
        }
        if (repaymentType === 'io' && (isNaN(ioTermYears) || ioTermYears >= loanTermYears)) {
            alert('Interest-only term must be less than the total loan term.');
            return;
        }

        // Core calculation variables
        const monthlyInterestRate = (annualInterestRate / 100) / 12;
        const totalPayments = loanTermYears * 12;
        
        let monthlyPayment, totalInterest, totalPrincipal = loanAmount;

        if (repaymentType === 'p&i') {
            // Principal and Interest Calculation
            const numerator = monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalPayments);
            const denominator = Math.pow(1 + monthlyInterestRate, totalPayments) - 1;
            monthlyPayment = loanAmount * (numerator / denominator);
            const totalPaid = monthlyPayment * totalPayments;
            totalInterest = totalPaid - loanAmount;
            repaymentPeriodEl.textContent = 'Monthly Repayment (P&I)';

        } else {
            // Interest Only Calculation
            const ioPayments = ioTermYears * 12;
            const piPayments = (loanTermYears - ioTermYears) * 12;

            // IO period payment
            const ioMonthlyPayment = loanAmount * monthlyInterestRate;
            monthlyPayment = ioMonthlyPayment; // Display the initial IO payment
            repaymentPeriodEl.textContent = `Monthly Repayment (IO for ${ioTermYears} years)`;

            // P&I period payment (after IO period)
            const numerator = monthlyInterestRate * Math.pow(1 + monthlyInterestRate, piPayments);
            const denominator = Math.pow(1 + monthlyInterestRate, piPayments) - 1;
            const piMonthlyPayment = loanAmount * (numerator / denominator);
            
            // Total interest calculation
            const totalIoInterest = ioMonthlyPayment * ioPayments;
            const totalPiPaid = piMonthlyPayment * piPayments;
            const totalPiInterest = totalPiPaid - loanAmount;
            totalInterest = totalIoInterest + totalPiInterest;
        }
        
        // Display results
        displayResults(monthlyPayment, totalPrincipal, totalInterest);
    }

    // --- Display Logic ---
    function displayResults(monthlyPayment, totalPrincipal, totalInterest) {
        const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
        
        monthlyRepaymentEl.textContent = currencyFormatter.format(monthlyPayment);
        totalPrincipalEl.textContent = currencyFormatter.format(totalPrincipal);
        totalInterestEl.textContent = currencyFormatter.format(totalInterest);

        // Show the results card with animation
        resultsCard.classList.add('show');

        // Update or create the chart
        updateChart(totalPrincipal, totalInterest);
    }

    // --- Chart Logic ---
    function updateChart(principal, interest) {
        if (repaymentChart) {
            repaymentChart.destroy();
        }
        
        const ctx = chartCanvas.getContext('2d');
        repaymentChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Total Principal', 'Total Interest'],
                datasets: [{
                    data: [principal, interest],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)', // blue-500
                        'rgba(239, 68, 68, 0.8)'   // red-500
                    ],
                    borderColor: [
                        'rgba(59, 130, 246, 1)',
                        'rgba(239, 68, 68, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: document.body.classList.contains('dark') ? '#E5E7EB' : '#4B5563',
                            font: {
                                size: 14,
                                family: "'Inter', sans-serif"
                            }
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }

    // --- Utility Functions ---
    
    // Add dark mode toggle functionality
    function addDarkModeToggle() {
        const darkModeToggle = document.createElement('button');
        darkModeToggle.innerHTML = '🌙';
        darkModeToggle.className = 'fixed top-4 right-4 p-2 bg-gray-200 dark:bg-gray-700 rounded-full shadow-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors';
        darkModeToggle.title = 'Toggle Dark Mode';
        
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            darkModeToggle.innerHTML = isDark ? '☀️' : '🌙';
            
            // Update chart colors if it exists
            if (repaymentChart) {
                const chartOptions = repaymentChart.options;
                chartOptions.plugins.legend.labels.color = isDark ? '#E5E7EB' : '#4B5563';
                repaymentChart.update();
            }
        });
        
        document.body.appendChild(darkModeToggle);
    }

    // Initialize dark mode toggle
    addDarkModeToggle();

    // Add sample data button for testing
    function addSampleDataButton() {
        const sampleButton = document.createElement('button');
        sampleButton.textContent = 'Load Sample Data';
        sampleButton.className = 'w-full mt-4 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500';
        
        sampleButton.addEventListener('click', function() {
            document.getElementById('loan-amount').value = '500000';
            document.getElementById('interest-rate').value = '3.5';
            document.getElementById('loan-term').value = '30';
            document.querySelector('input[name="repayment-type"][value="p&i"]').checked = true;
            ioTermContainer.classList.remove('show');
            ioTermInput.required = false;
            
            calculateAndDisplay();
        });
        
        form.appendChild(sampleButton);
    }

    // Initialize sample data button
    addSampleDataButton();

    // Add sakura petals falling effect
    function createSakuraPetals() {
        const petalCount = 15;
        
        for (let i = 0; i < petalCount; i++) {
            setTimeout(() => {
                const petal = document.createElement('div');
                petal.className = 'sakura-petal';
                
                // Random size between 10px and 20px
                const size = Math.random() * 10 + 10;
                petal.style.width = size + 'px';
                petal.style.height = size + 'px';
                
                // Random starting position
                petal.style.left = Math.random() * 100 + 'vw';
                
                // Random animation duration between 10s and 20s
                const duration = Math.random() * 10 + 10;
                petal.style.animationDuration = duration + 's';
                
                // Random delay
                petal.style.animationDelay = Math.random() * 5 + 's';
                
                document.body.appendChild(petal);
                
                // Remove petal after animation completes
                setTimeout(() => {
                    if (petal.parentNode) {
                        petal.parentNode.removeChild(petal);
                    }
                }, duration * 1000);
            }, i * 1000); // Stagger petal creation
        }
    }

    // Start sakura petals animation
    createSakuraPetals();
    
    // Continue creating petals every 20 seconds
    setInterval(createSakuraPetals, 20000);
});
