!include "MUI2.nsh"
!define APP_NAME "SpiritVideo"
!define PUBLISHER "ProjectFixDev"
Name "${APP_NAME}"
OutFile "SpiritVideo-Setup.exe"
InstallDir "$LOCALAPPDATA\\Programs\\SpiritVideo"
RequestExecutionLevel user
!define MUI_ABORTWARNING
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Russian"
Section "Install"
  SetOutPath "$INSTDIR"
  ; Copy the packaged desktop app to desktop/release before compiling.
  File /r "..\\desktop\\release\\*.*"
  WriteUninstaller "$INSTDIR\\Uninstall.exe"
  WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\SpiritVideo" "DisplayName" "${APP_NAME}"
  WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\SpiritVideo" "Publisher" "${PUBLISHER}"
  WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\SpiritVideo" "UninstallString" '"$INSTDIR\\Uninstall.exe"'
  CreateShortCut "$SMPROGRAMS\\SpiritVideo.lnk" "$INSTDIR\\SpiritVideo.exe"
SectionEnd
Section "Uninstall"
  Delete "$SMPROGRAMS\\SpiritVideo.lnk"
  DeleteRegKey HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\SpiritVideo"
  RMDir /r "$INSTDIR"
SectionEnd