var e=`<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ site_titre }} — {{ env_name }}</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0 }
    .bandeau { background: {{ env_couleur }}; color: #fff; padding: 12px 20px; font-weight: 800; letter-spacing: .08em }
    main { padding: 24px 20px; line-height: 1.6 }
  </style>
</head>
<body>
  <div class="bandeau">{{ env_name | upper }}</div>
  <main>
    <h1>{{ site_titre }}</h1>
    <p>Version {{ app_version }}</p>
    <p>Servi par <strong>{{ inventory_hostname }}</strong> ({{ ansible_facts['distribution'] }} {{ ansible_facts['distribution_version'] }})</p>
    <p>Jeton d'API : {{ ('configuré, ' ~ (api_token | length) ~ ' caractères') if (api_token | default('') | length > 0) else 'non configuré' }}</p>
  </main>
</body>
</html>
`;export{e as default};