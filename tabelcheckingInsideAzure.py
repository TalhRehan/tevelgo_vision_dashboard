# from flask import Flask, jsonify
# from azure.data.tables import TableServiceClient
# import os
# from dotenv import load_dotenv
# load_dotenv()
#
#
# app = Flask(__name__)
#
#
# # Your Azure Table Storage connection string (set this in your environment)
# AZURE_CONNECTION_STRING = os.getenv('AZURE_TABLE_CONNECTION_STRING')
#
# if not AZURE_CONNECTION_STRING:
#     raise ValueError("Please set the AZURE_TABLE_CONNECTION_STRING environment variable.")
#
# # Common function to fetch data from any Azure Table Storage table
# def get_table_data(table_name):
#     try:
#         table_service = TableServiceClient.from_connection_string(conn_str=AZURE_CONNECTION_STRING)
#         table_client = table_service.get_table_client(table_name=table_name)
#         entities = table_client.list_entities()
#
#         data = []
#         for entity in entities:
#             data.append(dict(entity))
#
#         return data
#     except Exception as e:
#         return {"error": str(e)}
#
# # Route to view data from AuthorizedVehicles table
# @app.route('/view/vehicles', methods=['GET'])
# def view_vehicles():
#     data = get_table_data("AuthorizedVehicles")
#     return jsonify(data)
#
# # Route to view data from AuthorizedPedestrians table
# @app.route('/view/pedestrians', methods=['GET'])
# def view_pedestrians():
#     data = get_table_data("AuthorizedPedestrians")
#     return jsonify(data)
#
# if __name__ == '__main__':
#     app.run(debug=True, host='0.0.0.0', port=5000)
import os
from azure.data.tables import TableServiceClient
from azure.core.exceptions import ResourceNotFoundError
from dotenv import load_dotenv
load_dotenv()
# Load environment variables
AZURE_STORAGE_CONNECTION_STRING = os.getenv("AZURE_TABLE_CONNECTION_STRING")
AZURE_VEHICLE_LOGS_NAME = os.getenv('AZURE_VEHICLE_LOGS_NAME', 'VehicleLogs')
AZURE_PEDESTRIAN_LOGS_NAME = os.getenv('AZURE_PEDESTRIAN_LOGS_NAME', 'PedestrianLogs')

def print_table_entities(table_client, table_name):
    print(f"\nContents of table '{table_name}':")
    try:
        entities = list(table_client.list_entities())
        if not entities:
            print("  (Empty)")
        for entity in entities:
            print(entity)
        return entities
    except ResourceNotFoundError:
        print(f"  Table '{table_name}' not found.")
        return []

def delete_all_entities(table_client, table_name):
    print(f"\nDeleting all entities from table '{table_name}'...")
    try:
        entities = list(table_client.list_entities())
        for entity in entities:
            partition_key = entity["PartitionKey"]
            row_key = entity["RowKey"]
            table_client.delete_entity(partition_key, row_key)
        print("  All entities deleted.")
    except ResourceNotFoundError:
        print(f"  Table '{table_name}' not found.")

def main():
    if not AZURE_STORAGE_CONNECTION_STRING:
        print("Missing AZURE_STORAGE_CONNECTION_STRING environment variable.")
        return

    # Create service client
    service_client = TableServiceClient.from_connection_string(conn_str=AZURE_STORAGE_CONNECTION_STRING)

    # Access tables
    vehicle_table = service_client.get_table_client(AZURE_VEHICLE_LOGS_NAME)
    pedestrian_table = service_client.get_table_client(AZURE_PEDESTRIAN_LOGS_NAME)

    # Print contents
    print_table_entities(vehicle_table, AZURE_VEHICLE_LOGS_NAME)
    print_table_entities(pedestrian_table, AZURE_PEDESTRIAN_LOGS_NAME)

    # #Delete all contents
    # delete_all_entities(vehicle_table, AZURE_VEHICLE_LOGS_NAME)
    # delete_all_entities(pedestrian_table, AZURE_PEDESTRIAN_LOGS_NAME)

if __name__ == "__main__":
    main()
