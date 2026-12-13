var e=`Proxy d'entreprise qui inspecte le TLS (erreurs « PKIX path building failed » ou « certificate verify failed »
pendant docker compose build) : dépose ici le certificat de l'autorité de ton entreprise, au format PEM, avec
l'extension .crt. Il sera ajouté aux images de Jenkins et de l'agent à la construction.
Sans proxy, laisse ce dossier tel quel.
`;export{e as default};