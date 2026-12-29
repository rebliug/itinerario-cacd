@echo off
rem Faz o servidor do HD ligar sozinho quando o Windows abrir (espera ate 10 min o HD aparecer). Para desfazer: DESLIGAR DO WINDOWS.cmd
set "V=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\Itinerario HD.vbs"
> "%V%" echo Set f = CreateObject("Scripting.FileSystemObject") : Set w = CreateObject("WScript.Shell")
>>"%V%" echo For t = 1 To 60
>>"%V%" echo   For Each d In f.Drives
>>"%V%" echo     q = d.DriveLetter ^& ":\Servidor HD\LIGAR O HD.cmd"
>>"%V%" echo     If f.FileExists(q) Then w.CurrentDirectory = d.DriveLetter ^& ":\Servidor HD" : w.Run Chr(34) ^& q ^& Chr(34), 7, False : WScript.Quit
>>"%V%" echo   Next
>>"%V%" echo   WScript.Sleep 10000
>>"%V%" echo Next
echo Pronto: o servidor do HD liga sozinho (minimizado) quando o Windows abrir, com o HD conectado.
pause
