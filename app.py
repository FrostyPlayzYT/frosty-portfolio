from flask import Flask, render_template

app = Flask(__name__)

DISCORD_USER = "notfrostylmao"
CONTACT_SERVER = "https://discord.gg/wMNCF5e3NK"
SERVERS = [
    {"name": "Utopia Studios", "url": "https://discord.gg/ut0pia"},
    {"name": "RocketStore", "url": "https://discord.gg/rocketstore"}
]

@app.route('/')
def index():
    return render_template('index.html',
                           discord_user=DISCORD_USER,
                           contact_server=CONTACT_SERVER,
                           servers=SERVERS)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
