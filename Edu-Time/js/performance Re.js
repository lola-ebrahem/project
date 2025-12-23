    // Sample data for the pie chart
    const subjects = ['Mathematics', 'Science', 'History', 'English'];
    const studyHours = [8, 6, 4, 6];

    // Create the pie chart
    const ctx = document.getElementById('studyTimeChart').getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: subjects,
        datasets: [{
          label: 'Study Time Distribution',
          data: studyHours,
          backgroundColor: ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          }
        }
      }
    });