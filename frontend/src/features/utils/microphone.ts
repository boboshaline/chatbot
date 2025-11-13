
export const handleMicClick = (
  setInputValue: React.Dispatch<React.SetStateAction<string>>,
  handleSend: () => void
) => {
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech recognition not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = true; // show partial results while speaking
  recognition.maxAlternatives = 1;
  recognition.continuous = false; // can set true to keep listening continuously

  recognition.onresult = (event: any) => {
    // get the last result
    const transcript = Array.from(event.results)
      .map((result: any) => result[0].transcript)
      .join("");

    setInputValue(transcript); // update input in real time
  };

  recognition.onend = () => {
    // when user stops speaking, automatically send the message
    if (recognition.resultIndex > 0) handleSend();
  };

  recognition.onerror = (event: any) => {
    console.error("Speech recognition error:", event.error);
  };

  console.log("Starting speech recognition...");
  recognition.start();
};

// const handleMicClick = () => {
  //   const SpeechRecognition =
  //     (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  //   if (!SpeechRecognition) {
  //     alert("Speech recognition not supported in this browser.");
  //     return;
  //   }

  //   const recognition = new SpeechRecognition();
  //   recognition.lang = "en-US";
  //   recognition.interimResults = false;
  //   recognition.maxAlternatives = 1;

  //   recognition.onresult = (event: any) => {
  //     const transcript = event.results[0][0].transcript;
  //     setInputValue(transcript);
  //     handleSend();
  //   };

  //   recognition.onerror = (event: any) => {
  //     console.error("Speech recognition error:", event.error);
  //   };

  //   recognition.start();
  // };