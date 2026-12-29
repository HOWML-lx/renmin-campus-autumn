Unicode true
ManifestDPIAware true
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 32
CRCCheck force
BrandingText "${PRODUCT}   ·   ${VERSION}"
Name "${PRODUCT}"
OutFile "${OUT}"
InstallDir "$LOCALAPPDATA\Programs\${PRODUCT}"
ShowInstDetails nevershow
ShowUninstDetails nevershow

!include "MUI2.nsh"
!include "LogicLib.nsh"
!include "WinVer.nsh"
!include "x64.nsh"
!define UNINSTALL_ROOT "Software\Microsoft\Windows\CurrentVersion\Uninstall"
Var ProductKey
!define UNINSTALL_KEY "${UNINSTALL_ROOT}\$ProductKey"

; Recognize an existing installation of this product from its registered
; title, path and uninstaller. Upgrades keep one entry in Windows Settings.
!macro FindProduct
  StrCpy $ProductKey "Renmin.Autumn.Campus"
  StrCpy $0 0
  nextProduct:
    ClearErrors
    EnumRegKey $1 HKCU "${UNINSTALL_ROOT}" $0
    IfErrors productFound
    StrCmp $1 "" productFound
    IntOp $0 $0 + 1
    StrCpy $2 $1 14 -14
    StrCmp $2 ".Autumn.Campus" 0 nextProduct
    ReadRegStr $2 HKCU "${UNINSTALL_ROOT}\$1" "DisplayName"
    StrCmp $2 "${PRODUCT}" 0 nextProduct
    ReadRegStr $2 HKCU "${UNINSTALL_ROOT}\$1" "InstallLocation"
    StrCmp $2 "" nextProduct
    ReadRegStr $3 HKCU "${UNINSTALL_ROOT}\$1" "UninstallString"
    StrCmp $3 '"$2\Uninstall.exe"' 0 nextProduct
    IfFileExists "$2\${PRODUCT}.exe" 0 nextProduct
    StrCpy $ProductKey $1
  productFound:
    ClearErrors
!macroend

VIProductVersion "${VERSION}.0"
VIAddVersionKey /LANG=2052 "ProductName" "${PRODUCT}"
VIAddVersionKey /LANG=2052 "ProductVersion" "${VERSION}"
VIAddVersionKey /LANG=2052 "FileVersion" "${VERSION}.0"
VIAddVersionKey /LANG=2052 "FileDescription" "${PRODUCT} 安装程序"
VIAddVersionKey /LANG=2052 "CompanyName" "秋日漫游（个人项目）"
VIAddVersionKey /LANG=2052 "LegalCopyright" "秋日漫游（个人项目）"

!define MUI_ICON "autumn.ico"
!define MUI_UNICON "autumn.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEFINISHPAGE_BITMAP "welcome.bmp"
!define MUI_WELCOMEFINISHPAGE_BITMAP_STRETCH FitControl
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "welcome.bmp"
!define MUI_WELCOMEPAGE_TITLE "${PRODUCT}"
!define MUI_WELCOMEPAGE_TEXT "欢迎来到中国人民大学中关村校区。$\r$\n$\r$\n安装后就能离线漫游校园，无需额外下载。程序将为当前用户创建开始菜单和桌面快捷方式。$\r$\n$\r$\n点击「下一步」选择安装位置。"
!insertmacro MUI_PAGE_WELCOME
!define MUI_PAGE_CUSTOMFUNCTION_LEAVE CheckDirectory
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_TITLE "安装完成"
!define MUI_FINISHPAGE_TEXT "打开「${PRODUCT}」，等东门下方出现进入提示后，按任意键或单击画面。$\r$\n$\r$\nW A S D  移动，空格跳跃，鼠标环顾。$\r$\nM  打开地图，点击地标传送。$\r$\nEsc  查看游戏说明或退出游戏。"
!define MUI_FINISHPAGE_RUN "$INSTDIR\${PRODUCT}.exe"
!define MUI_FINISHPAGE_RUN_TEXT "启动${PRODUCT}"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_UNPAGE_FINISH
!insertmacro MUI_LANGUAGE "SimpChinese"

; A running game holds the image open. Do not leave a half-upgraded or
; partially uninstalled runtime behind. OPEN_EXISTING never truncates it.
!macro EnsureClosed
  checkImage:
    IfFileExists "$INSTDIR\${PRODUCT}.exe" 0 imageReady
    System::Call 'kernel32::CreateFileW(w "$INSTDIR\${PRODUCT}.exe", i 0x40000000, i 7, p 0, i 3, i 0, p 0) p.r1'
    ${If} $1 == -1
      MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "暂时无法更新游戏文件。请关闭「${PRODUCT}」后重试。" /SD IDCANCEL IDRETRY checkImage
      SetErrorLevel 1
      Abort
    ${EndIf}
    System::Call 'kernel32::CloseHandle(p r1)'
  imageReady:
!macroend

Function .onInit
  ${IfNot} ${AtLeastWin10}
  ${OrIfNot} ${RunningX64}
    MessageBox MB_ICONSTOP|MB_OK "此版本需要 64 位 Windows 10 或更高版本。" /SD IDOK
    SetErrorLevel 1
    Abort
  ${EndIf}
  SetShellVarContext current
  SetRegView 64
  !insertmacro FindProduct
  ReadRegStr $0 HKCU "${UNINSTALL_KEY}" "InstallLocation"
  ${If} $0 != ""
    StrCpy $INSTDIR $0
  ${EndIf}
FunctionEnd

Function CheckDirectory
  ReadRegStr $0 HKCU "${UNINSTALL_KEY}" "InstallLocation"
  ${If} $INSTDIR != $0
    ${If} $0 != ""
      IfFileExists "$0\${PRODUCT}.exe" 0 +4
      MessageBox MB_OK|MB_ICONEXCLAMATION "游戏已经安装在 $0。请使用原目录更新，或先卸载旧版本再更换目录。" /SD IDOK
      SetErrorLevel 1
      Abort
    ${EndIf}
    IfFileExists "$INSTDIR\*.*" 0 done
    FindFirst $1 $2 "$INSTDIR\*.*"
    scan:
      ${If} $2 == ""
        FindClose $1
        Goto done
      ${EndIf}
      ${If} $2 != "."
      ${AndIf} $2 != ".."
        FindClose $1
        MessageBox MB_OK|MB_ICONEXCLAMATION "请选择空文件夹，或为游戏新建一个文件夹。" /SD IDOK
        SetErrorLevel 1
        Abort
      ${EndIf}
      FindNext $1 $2
      Goto scan
  ${EndIf}
  done:
  !insertmacro EnsureClosed
  SetErrorLevel 0
FunctionEnd

Section "${PRODUCT}"
  IfSilent 0 +2
  Call CheckDirectory
  SetOutPath "$INSTDIR"
  SetOverwrite on
  File /r "${APP_DIR}\*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  SetOutPath "$INSTDIR"
  CreateShortCut "$SMPROGRAMS\${PRODUCT}.lnk" "$INSTDIR\${PRODUCT}.exe" "" "$INSTDIR\autumn.ico" 0
  CreateShortCut "$DESKTOP\${PRODUCT}.lnk" "$INSTDIR\${PRODUCT}.exe" "" "$INSTDIR\autumn.ico" 0

  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayName" "${PRODUCT}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "Publisher" "秋日漫游（个人项目）"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayIcon" '"$INSTDIR\autumn.ico",0'
  WriteRegStr HKCU "${UNINSTALL_KEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "${UNINSTALL_KEY}" "QuietUninstallString" '"$INSTDIR\Uninstall.exe" /S'
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "EstimatedSize" ${APP_SIZE}
SectionEnd

Function un.onInit
  SetShellVarContext current
  SetRegView 64
  !insertmacro FindProduct
  !insertmacro EnsureClosed
FunctionEnd

Section "Uninstall"
  ReadRegStr $0 HKCU "${UNINSTALL_KEY}" "InstallLocation"
  ${If} $INSTDIR == $0
    Delete "$SMPROGRAMS\${PRODUCT}.lnk"
    Delete "$DESKTOP\${PRODUCT}.lnk"
    DeleteRegKey HKCU "${UNINSTALL_KEY}"
  ${EndIf}
  !include "manifest.nsh"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
