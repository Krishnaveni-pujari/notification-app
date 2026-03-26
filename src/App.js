import React from "react";

function App() {

  const requestPermission = async () => {
    if (!("Notification" in window)) {
      alert("Browser does not support notifications");
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      alert("Permission granted!");
    } else {
      alert("Permission denied!");
    }
  };

  const showNotification = () => {
    if (Notification.permission === "granted") {
      new Notification("Hello 👋", {
        body: "This is your first notification!",
        icon: "https://cdn-icons-png.flaticon.com/512/1827/1827392.png"
      });
    } else {
      alert("Enable permission first");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Notification App</h1>

      <button onClick={requestPermission}>
        Enable Notifications
      </button>

      <br /><br />

      <button onClick={showNotification}>
        Show Notification
      </button>
    </div>
  );
}

export default App;