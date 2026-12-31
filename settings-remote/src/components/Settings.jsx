import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {setTheme,setNotification} from "host/store"


function Settings(){
    const dispatch = useDispatch()

    const theme = useSelector((state)=>state.settings.theme)
    const notifications = useSelector((state)=>state.settings.notifications)

    const handleThemeChange = (e)=>{
        dispatch(setTheme(e.target.value))
    }
    const handleNotificationChange = (e)=>{
        dispatch(setNotification(e.target.value))
    }

    return (
    <div style={{
      padding: "30px",
      maxWidth: "600px",
      margin: "auto"
    }}>
      <h1>Application Settings</h1>

      
      <div style={{ marginBottom: "25px" }}>
        <h3>Theme Preference</h3>

        <select
          value={theme}
          onChange={handleThemeChange}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>

        <p>Current Theme: {theme}</p>
      </div>

      <hr />

      <div style={{ marginTop: "25px" }}>
        <h3>Notifications</h3>

        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={handleNotificationChange}
          />

          Enable Notifications
        </label>

        <p>
          Notifications are currently:
          {notifications ? " Enabled" : " Disabled"}
        </p>
      </div>
    </div>
  )
}

export default Settings