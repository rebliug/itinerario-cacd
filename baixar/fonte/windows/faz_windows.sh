# Monta no Windows (Git Bash). Uso: bash faz_windows.sh PASTA_VAZIA
# Precisa em PASTA_VAZIA: pk/tasks/net472 (pacote NuGet Microsoft.Net.Compilers.Toolset 4.8.0) e velho/ com core, forms, l64 e l86,
# que sao os recursos de dentro do Itinerario.exe atual (Assembly.GetManifestResourceStream). O programa sai em novo/.
R=$(cd "$(dirname "$0")/.." && pwd); cd "$1" || exit 1; mkdir -p novo
mkdir -p src; cp $R/windows.cs src/Nav.cs; cp $R/servidor_hd.py "$R/windows/LIGAR O HD.cmd" "$R/windows/ESVAZIAR LIXEIRA.cmd" $R/windows/*.ico src/
mkdir -p ref; cp velho/core ref/Microsoft.Web.WebView2.Core.dll; cp velho/forms ref/Microsoft.Web.WebView2.WinForms.dll; cp velho/l64 velho/l86 src/
cd src && MSYS2_ARG_CONV_EXCL='*' ../pk/tasks/net472/csc.exe -nologo -target:winexe -platform:anycpu -optimize+ -langversion:7.3 -deterministic -win32icon:i.ico -out:..\\novo\\Itinerario.exe -r:System.Windows.Forms.dll -r:System.Drawing.dll -r:System.IO.Compression.dll -r:System.Web.Extensions.dll -r:..\\ref\\Microsoft.Web.WebView2.Core.dll -r:..\\ref\\Microsoft.Web.WebView2.WinForms.dll -resource:..\\ref\\Microsoft.Web.WebView2.Core.dll,core -resource:..\\ref\\Microsoft.Web.WebView2.WinForms.dll,forms -resource:l64,l64 -resource:l86,l86 -resource:servidor_hd.py,servidor_hd.py "-resource:LIGAR O HD.cmd,LIGAR O HD.cmd" "-resource:ESVAZIAR LIXEIRA.cmd,ESVAZIAR LIXEIRA.cmd" Nav.cs
