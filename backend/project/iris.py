from main import app
from fastapi.responses import HTMLResponse,JSONResponse
from pydantic import Field,BaseModel
from typing import Annotated
import pickle,pandas

with open("model/iris.pkl","rb") as f:
    model=pickle.load(f)

iris_labels = {0: "Setosa", 1: "Versicolor", 2: "Virginica"}

class mdata(BaseModel):
    sepal_length: Annotated[float, Field(..., description="add the sepal length of flower", gt=4.3, lt=7.9)]
    sepal_width: Annotated[float, Field(..., description="add the sepal width of flower", gt=2.0, lt=4.4)]
    petal_length: Annotated[float, Field(..., description="add the petal length of flower", gt=1.0, lt=6.9)]
    petal_width: Annotated[float, Field(..., description="add the petal width of flower", gt=0.1, lt=2.5)]



@app.post("/iris")
def predict(data:mdata):
    input_df = pandas.DataFrame([{
        'sepal_length': data.sepal_length,    # lowercase
        'sepal_width': data.sepal_width,      # lowercase
        'petal_length': data.petal_length,    # lowercase  
        'petal_width': data.petal_width       # lowercase
    }])

    pre = model.predict(input_df.values)[0]
    flower_name = iris_labels[int(pre)]

    return JSONResponse(status_code=200,content={"predict":flower_name})