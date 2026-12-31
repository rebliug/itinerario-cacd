#!/bin/sh
# Monta o app "Itinerário Foco" sem o Android SDK (o dl.google.com não abre na nuvem):
# javac contra o android-all do Robolectric (Maven Central), dx do dalvik-dx (Maven Central), manifesto binário com pyaxml (PyPI)
# e assinatura v2 com apksig 2.3.0 (Maven Central). A chave fica fora do repositório (/mnt/project-files/.chaves/foco.p12, senha no foco.senha ao lado).
set -e; D=$(cd "$(dirname "$0")" && pwd); T=${T:-/home/claude/and}; K=${K:-/mnt/project-files/.chaves/foco.p12}
mkdir -p $T/src/br/guilber/itinerario/foco && cp $D/Regra.java $D/Ouvinte.java $D/Acao.java $D/Foco.java $T/src/br/guilber/itinerario/foco/
cd $T && rm -rf cls && mkdir cls && javac -nowarn -encoding UTF-8 --release 8 -cp all.jar -d cls src/br/guilber/itinerario/foco/*.java
java -cp dx.jar com.android.dx.command.Main --dex --min-sdk-version=26 --output=classes.dex cls
python3 -c "import pyaxml;from lxml import etree;a=pyaxml.AXML();a.from_xml(etree.parse('$D/man.xml').getroot());a.compute();open('AndroidManifest.xml','wb').write(a.pack())"
rm -f cru.apk Foco.apk && zip -q -X -0 cru.apk AndroidManifest.xml && zip -q -X cru.apk classes.dex
javac -nowarn -cp apksig.jar -d . $D/Assina.java
java --add-exports java.base/sun.security.x509=ALL-UNNAMED --add-exports java.base/sun.security.pkcs=ALL-UNNAMED --add-exports java.base/sun.security.util=ALL-UNNAMED -cp apksig.jar:. Assina $K "$(cat ${K%.p12}.senha)" cru.apk Foco.apk
cp Foco.apk $D/../../ItinerarioFoco.apk
