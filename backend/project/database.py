# from pymongo import MongoClient
# from main import app
# from fastapi import HTTPException

# def mongo_conn():
#     try:
#         engine = MongoClient("127.0.0.1", port=27017)
#         print("mongo conn", engine)
#         return engine.portfolio_db
#     except Exception as e:
#         print(f"Connection lost: {e}")
#         return None

# db = mongo_conn()

# def serialize_mongo(data):
#     """Utility to convert MongoDB documents (with ObjectId) to JSON serializable objects."""
#     if isinstance(data, list):
#         for item in data:
#             if "_id" in item:
#                 item["_id"] = str(item["_id"])
#     elif isinstance(data, dict):
#         if "_id" in data:
#             data["_id"] = str(data["_id"])
#     return data

# @app.get("/certificates/samatrix")
# def get_samatrix_certificates():
#     if db is None:
#         raise HTTPException(status_code=500, detail="Database connection failed")
#     try:
#         # Category specified by user: Samatrix
#         certificates = list(db.certificates.find({"category": "Samatrix"}))
#         return serialize_mongo(certificates)
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# @app.get("/certificates/ibm")
# def get_ibm_certificates():
#     if db is None:
#         raise HTTPException(status_code=500, detail="Database connection failed")
#     try:
#         # Category specified by user: ibm
#         certificates = list(db.certificates.find({"category": "IBM"}))
#         return serialize_mongo(certificates)
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))
