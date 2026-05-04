from flask import Flask, jsonify, request
import random

app = Flask(__name__, static_folder='.', static_url_path='')

EMOJIS = ['🍎','🍌','🍇','🍓','🍒','🍑','🥝','🍍',
          '🌸','🌺','🌻','🌈','⭐','🎯','🎲','🎸']

@app.route('/')
def home():
    return app.send_static_file('index.html')

@app.route('/new-game', methods=['GET'])
def new_game():
    pairs = EMOJIS[:8]
    board = pairs * 2
    random.shuffle(board)
    return jsonify({'board': board})

import webbrowser
import threading

if __name__ == '__main__':
    threading.Timer(1.2, lambda: webbrowser.open('http://127.0.0.1:5000')).start()
    app.run(debug=True)