const apiKeyInput = document.getElementById('apiKey');
const scanBtn = document.getElementById('scanBtn');
const resultDiv = document.getElementById('result');
const loader = document.getElementById('loader');

chrome.storage.local.get(['gemini_key'], (res) => {
  if (res.gemini_key) apiKeyInput.value = res.gemini_key;
});

scanBtn.addEventListener('click', async () => {
  const key = apiKeyInput.value.trim();
  if (!key) return alert("Please enter an API Key");
  chrome.storage.local.set({ gemini_key: key });

  loader.style.display = 'block';
  resultDiv.style.display = 'none';

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const scriptRes = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => document.body.innerText
    });

    const text = scriptRes[0].result.substring(0, 15000);
    const prompt = "Summarize these Terms & Conditions. List 3 Red Flags and 3 Green Flags. Be very brief.";
    
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt + "\n\n" + text }] }] })
    });

    const data = await response.json();
    resultDiv.innerText = data.candidates[0].content.parts[0].text;
    resultDiv.style.display = 'block';
  } catch (e) {
    resultDiv.innerText = "Error: " + e.message;
    resultDiv.style.display = 'block';
  } finally {
    loader.style.display = 'none';
  }
});