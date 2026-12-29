; Celâlname kurulum dosyası. Yönetici izni istemez, yalnız o kullanıcıya kurar. derle.sh çağırır: SURUM, KAYNAK, CIKTI
Unicode true
!include MUI2.nsh
Name "Celâlname"
OutFile "${CIKTI}"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\Celalname"
!ifdef HIZLI
  SetCompressor zlib
!else
  SetCompressor /SOLID lzma
  SetCompressorDictSize 64
!endif
VIProductVersion "${SURUM}.0"
VIAddVersionKey /LANG=1055 ProductName "Celâlname"
VIAddVersionKey /LANG=1055 FileDescription "Celâlname kurulumu"
VIAddVersionKey /LANG=1055 CompanyName "Zebercet"
VIAddVersionKey /LANG=1055 LegalCopyright "Zebercet"
VIAddVersionKey /LANG=1055 FileVersion "${SURUM}"
VIAddVersionKey /LANG=1055 ProductVersion "${SURUM}"
!define MUI_ICON "${IKON}"
!define MUI_UNICON "${IKON}"
!define MUI_FINISHPAGE_RUN "$INSTDIR\Celalname.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Celâlname'yi aç"
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Turkish"
!define KAYIT "Software\Microsoft\Windows\CurrentVersion\Uninstall\Celalname"

; Oyun açıksa dosyaları değiştirilemez: exe'nin üstüne yazılabiliyor mu diye bakar
!macro ACIKMI
  bak:
  IfFileExists "$INSTDIR\Celalname.exe" 0 kapali
  ClearErrors
  FileOpen $0 "$INSTDIR\Celalname.exe" a
  IfErrors 0 kapat
  MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "Celâlname açık görünüyor. Oyunu kapat, sonra yeniden dene." /SD IDCANCEL IDRETRY bak
  Abort
  kapat:
  FileClose $0
  kapali:
!macroend

Section
  !insertmacro ACIKMI
  RMDir /r "$INSTDIR\resources"
  RMDir /r "$INSTDIR\locales"
  SetOutPath "$INSTDIR"
  File /r "${KAYNAK}/*"
  WriteUninstaller "$INSTDIR\Kaldir.exe"
  CreateShortcut "$DESKTOP\Celâlname.lnk" "$INSTDIR\Celalname.exe"
  CreateShortcut "$SMPROGRAMS\Celâlname.lnk" "$INSTDIR\Celalname.exe"
  WriteRegStr HKCU "${KAYIT}" DisplayName "Celâlname"
  WriteRegStr HKCU "${KAYIT}" DisplayVersion "${SURUM}"
  WriteRegStr HKCU "${KAYIT}" Publisher "Zebercet"
  WriteRegStr HKCU "${KAYIT}" DisplayIcon "$INSTDIR\Celalname.exe"
  WriteRegStr HKCU "${KAYIT}" UninstallString '"$INSTDIR\Kaldir.exe"'
  WriteRegDWORD HKCU "${KAYIT}" NoModify 1
  WriteRegDWORD HKCU "${KAYIT}" NoRepair 1
SectionEnd

; Kayıtlar %APPDATA%\Celalname içindedir ve kaldırınca silinmez: yeniden kurunca oyun kaldığı yerden sürer
Section Uninstall
  !insertmacro ACIKMI
  Delete "$DESKTOP\Celâlname.lnk"
  Delete "$SMPROGRAMS\Celâlname.lnk"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${KAYIT}"
SectionEnd
