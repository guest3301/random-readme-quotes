"""
This script reads the HTML file containing quotes from wikiquotes, 
and parses it into the format [{'quote': <quote>, 'author': <author>}, ...]
Please run me from the root of the project folder:)
"""
import json

from bs4 import BeautifulSoup

with open('data/quotes.html', 'r') as file:
    quotes_file = file.read()
    file.close()

soup = BeautifulSoup(quotes_file, 'html.parser')
quotes = list()
def parse_quotes():
    for elem in soup.find_all('li'):
        obj = dict()
        line = elem.get_text().split("—") # This is a small helper, avoiding all the edge cases.
        # Welcome to the hell!
        obj['quote'], obj['author'] = line[0].rstrip().replace('\n',  '' ), line[1].lstrip() # To remove trailing & ending whitespaces in lines.
        quotes.append(obj)
    return quotes

if __name__=='__main__':
    with open('helper/quotes.json', 'w') as f:
        parse_quotes()
        json.dump(quotes, fp=f)
        f.close()