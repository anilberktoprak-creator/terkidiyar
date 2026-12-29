// Electron'un exe dosyasına oyunun adını, simgesini ve sürümünü yazar, gereksiz kapılarını kapatır. derle.sh çağırır
const fs = require('fs');
(async () => {
  const [exe, ico, surum] = process.argv.slice(2),
    { NtExecutable, NtExecutableResource, Resource, Data } = await import('resedit'),
    { flipFuses, FuseVersion, FuseV1Options: F } = await import('@electron/fuses');
  await flipFuses(exe, {
    version: FuseVersion.V1,
    [F.RunAsNode]: false,
    [F.EnableNodeOptionsEnvironmentVariable]: false,
    [F.EnableNodeCliInspectArguments]: false,
    [F.OnlyLoadAppFromAsar]: true,
  });
  const x = NtExecutable.from(fs.readFileSync(exe)),
    r = NtExecutableResource.from(x),
    grup = Resource.IconGroupEntry.fromEntries(r.entries);
  Resource.IconGroupEntry.replaceIconsForResource(
    r.entries,
    grup[0].id,
    grup[0].lang,
    Data.IconFile.from(fs.readFileSync(ico)).icons.map(i => i.data),
  );
  const v = Resource.VersionInfo.fromEntries(r.entries)[0],
    [a, b, c] = surum.split('.').map(Number),
    dil = v.getAllLanguagesForStringValues()[0];
  v.setFileVersion(a, b, c, 0, dil.lang);
  v.setProductVersion(a, b, c, 0, dil.lang);
  v.setStringValues(dil, {
    ProductName: 'Celâlname',
    FileDescription: 'Celâlname',
    CompanyName: 'Zebercet',
    LegalCopyright: 'Zebercet',
    InternalName: 'Celalname',
    OriginalFilename: 'Celalname.exe',
  });
  v.outputToResourceEntries(r.entries);
  r.outputResource(x);
  fs.writeFileSync(exe, Buffer.from(x.generate()));
})().catch(e => {
  console.error(e);
  process.exit(1);
});
