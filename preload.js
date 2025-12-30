const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  login: (username, password) => {
    return ipcRenderer.invoke('login', username, password);
  },    
  saveHematologyReport: (data) => ipcRenderer.invoke('save-hematology-report', data),
  getHematologyReports: () => ipcRenderer.invoke('get-hematology-reports'),
  viewReport: (reportId) => ipcRenderer.invoke('viewReport', reportId),
  fetchReportData: (reportId) => ipcRenderer.invoke('fetchReportData', reportId)
});



