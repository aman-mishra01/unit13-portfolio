# from main import app

# from pydantic import BaseModel, Field
# from googletrans import Translator         

# translator = Translator()

# LANG = { 
#     "english": "en",  "spanish": "es", "french": "fr",
#     "german":  "de",  "hindi":  "hi", "japanese": "ja",
# }

# class Request(BaseModel):
#     text: str                  = Field(..., example="Good evening")
#     source: str                = Field(..., example="english")
#     target: str                = Field(..., example="spanish")

# class Response(BaseModel):
#     translated: str

# @app.post("/translate", response_model=Response)
# async def translate_text(body: Request):
#     src = LANG.get(body.source.lower(), body.source)
#     dst = LANG.get(body.target.lower(), body.target)
#     out = (await translator.translate(body.text, src=src, dest=dst)).text
#     return Response(translated=out)

   
