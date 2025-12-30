const { app, BrowserWindow, ipcMain, dialog  } = require('electron');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

let db;
let mainWindow;

function createDatabaseConnection() {
  db = new sqlite3.Database('resources/db/ViretaLabApp.db', (err) => {
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
        icon: path.join(__dirname, 'favicon.ico'),
        frame: true,
        fullscreenable: true,
        webPreferences: {
          preload: path.join(__dirname, 'preload.js'),
          nativeWindowOpen: true, 
          contextIsolation: true,
          nodeIntegration: false
        },
        autoHideMenuBar: true,
  }); 
  mainWindow.loadFile('index.html');
  mainWindow.maximize();
  mainWindow.webContents.on('before-input-event', (event, input) => {
      if (input.key === 'F11') {
          const isFullScreen = mainWindow.isFullScreen();
          mainWindow.setFullScreen(!isFullScreen);
      }
  });
}


ipcMain.handle('login', (event, username, password) => {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM Users WHERE username = ? AND password = ?", [username, password], (err, row) => {
      if (err) { 
        reject("Login Problem: " + err.message);
      }
      if (row) {
        mainWindow.loadFile('dashboard.html');   
      } else {
        console.log("Login failed"); 
      }
    });
  });
});




// Handle request to fetch report data from database
ipcMain.handle('fetchReportData', async (event, reportId) => {

    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM HematologyReports WHERE Id = ?', [reportId], (err, row) => {
            if (err) {
                console.error('Error fetching report:', err);
                reject(err); // Reject the promise if there's an error
            }

            if (row) {
                // createReportWindow(reportId, row);
                resolve(row); // Resolve with the report data if found
            } else {
                resolve(null); // Resolve with null if no report found
            }
        });
    }).finally(() => {
        // Always close the database connection after fetching the data
        
    });
});


/*
ipcMain.on('open-report', (event, reportId) => {
  const childWin = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
    }
  });

  childWin.loadFile('report.html').then(() => {
    childWin.webContents.executeJavaScript(`
      const params = new URLSearchParams(window.location.search);
      console.log("Loaded reportId: ${reportId}");
    `);
  });
});
*/

// Separate function to create the report window and show the HTML page
function createReportWindow(reportId) {
    let reportWindow = new BrowserWindow({
        width: 800,
        height: 600,
        show: false,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            preload: path.join(__dirname, 'preload.js'),
        }
    });

    // Load the report HTML page
    reportWindow.loadURL(`file://${path.join(__dirname, 'report.html')}?reportId=${reportId}`);

    reportWindow.once('ready-to-show', () => {
        reportWindow.show();
    });

    reportWindow.on('closed', () => {
        reportWindow = null;
    });
}




// ipcMain হ্যান্ডলার দিয়ে ডাটাবেজ থেকে ডাটা পাঠানো
ipcMain.handle('get-hematology-reports', () => {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM HematologyReports LIMIT 10';  // ১০টি রিপোর্ট নিয়ে আসা
    db.all(sql, [], (err, rows) => {
      if (err) {
        reject(err.message);
      } else {
        resolve(rows);  // ডাটা রিটার্ন করা
      }
    });
  });
});

// ফর্ম ডাটা ইনসার্ট করার জন্য ipcMain হ্যান্ডলার
ipcMain.handle('save-hematology-report', (event, data) => {
    const {
        patient_idd, patient_name, age, sex, referred_by, specimen, test_date, reporting_date, hemoglobin, esr, wbc_count, neutrophils, lymphocytes, monocytes, eosinophils, basophils, total_eosinophil, rbc_count, hct_pcv, mcv, mch, mchc, rdw_cv, rdw_sd, platelet_count, mpv, pdw, pct, plcr, plcc
    } = data;

    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO HematologyReports (patient_idd, patient_name, age, sex, referred_by, specimen, test_date, reporting_date, hemoglobin, esr, wbc_count, neutrophils, lymphocytes, monocytes, eosinophils, basophils, total_eosinophil, rbc_count, hct_pcv, mcv, mch, mchc, rdw_cv, rdw_sd, platelet_count, mpv, pdw, pct, plcr, plcc)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        const values = [
          patient_idd, patient_name, age, sex, referred_by, specimen, test_date, reporting_date, hemoglobin, esr, wbc_count, neutrophils, lymphocytes, monocytes, eosinophils, basophils, total_eosinophil, rbc_count, hct_pcv, mcv, mch, mchc, rdw_cv, rdw_sd, platelet_count, mpv, pdw, pct, plcr, plcc
        ];

        db.run(sql, values, function(err) {
            if (err) {
                reject(`Error inserting data: ${err.message}`);
            } else {
                // ডাটা সফলভাবে ইনসার্ট হলে এলার্ট প্রদর্শন
                dialog.showMessageBox(mainWindow, {
                    type: 'info',
                    title: 'Success',
                    message: 'Hematology report has been successfully added!',
                    buttons: ['OK']
                });
                resolve('Data inserted successfully');
            }
        });
    });
});






app.whenReady().then(() => {
  createDatabaseConnection();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
});
