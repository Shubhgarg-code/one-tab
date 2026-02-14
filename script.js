if (command === 'clear') {
  output.innerHTML = '';
  
  // STOP EVERYTHING
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  if (stopwatchInterval) {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
  }

  showOutput('Terminal cleared.');
}