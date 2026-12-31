import com.android.apksig.ApkSigner;import java.io.*;import java.security.*;import java.security.cert.X509Certificate;import java.util.*;
public class Assina{public static void main(String[] a)throws Exception{KeyStore k=KeyStore.getInstance("PKCS12");k.load(new FileInputStream(a[0]),a[1].toCharArray());
PrivateKey p=(PrivateKey)k.getKey("foco",a[1].toCharArray());X509Certificate c=(X509Certificate)k.getCertificate("foco");
ApkSigner.SignerConfig s=new ApkSigner.SignerConfig.Builder("FOCO",p,Collections.singletonList(c)).build();
new ApkSigner.Builder(Collections.singletonList(s)).setInputApk(new File(a[2])).setOutputApk(new File(a[3])).setMinSdkVersion(26).setV1SigningEnabled(false).setV2SigningEnabled(true).build().sign();System.out.println("assinado");}}
