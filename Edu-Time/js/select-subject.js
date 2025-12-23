
  
    function goToQuiz() {
      const selected = document.getElementById("subjectSelect").value;
      if (selected) {
        window.location.href = selected;
      } else {
        alert("من فضلك اختار المادة أولاً 📘");
      }
    }
