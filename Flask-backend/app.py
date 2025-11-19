from datetime import datetime
from flask import Flask, render_template, request, jsonify, abort
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from sqlalchemy import delete, exc


app = Flask(__name__)
app.config['SECRET_KEY']='gs9df3nkj'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
db = SQLAlchemy(app)

CORS(app)

cors = CORS(app, resources={
    r"/*": {
        "origins": "*"
    }
})


with app.app_context():

    class User(db.Model):
        id = db.Column(db.Integer, primary_key=True)
        username = db.Column(db.String(50), index=True, unique=True)
        password = db.Column(db.String(128))

        def __repr__(self):
            return f'User {self.username}'

        
    class Customers(db.Model):
        id = db.Column(db.Integer, primary_key=True, autoincrement=True)
        name = db.Column(db.String(50), nullable=False)
        email = db.Column(db.String(50), nullable=False)
        phone_number = db.Column(db.String(20), nullable=True)
        newsletter_signup = db.Column(db.Boolean, nullable=False, default=False)
        reservations = db.relationship('Reservations', backref='customer', lazy=True)

        def __repr__(self):
            return f'Customers {self.id}' 
    
    class Reservations(db.Model):
        reservation_id = db.Column(db.Integer, primary_key=True)
        customer_id = db.Column(db.Integer, db.ForeignKey("customers.id"), nullable=False)
        reservation_Date= db.Column(db.String(20), nullable=False)
        time_slot = db.Column(db.String(20), nullable=False)
        table_number = db.Column(db.Integer, nullable=False)
        

        def __repr__(self):
            return f'Reservations {self.reservation_id}'
        
    class Food(db.Model):
        id = db.Column(db.Integer, primary_key=True)
        category = db.Column(db.String(50), nullable=False)
        name = db.Column(db.String(100), nullable=False)
        recipe = db.Column(db.Text, nullable=False)
        price = db.Column(db.Float, nullable=False)
        image = db.Column(db.String(200), nullable=True)

        def __repr__(self):
            return f"<Food {self.name}>"

    db.create_all()
    
    User.query.delete()
    adminUser = User(username="admin", password="admin")
    db.session.add(adminUser)
    db.session.commit()

    #Food.query.delete()
    #food1 = Food(id=1, name="Bruschetta", category="Starter", recipe="Fresh tomatoes, basil, olive oil, and toasted baguette slices:", price=8.50, image="/static/images/bruschetta.png")
    #food2 = Food(id=2, name="Caesar Salad", category="Starter", recipe="Crisp romaine with homemade Caesar dressing:", price=9.00, image="/static/images/CaesarSalad.png")
    #food3 = Food(id=3, name="Grilled Salmon", category="Main Course", recipe="Served with lemon butter sauce and seasonal vegetables:", price=22.00, image="/static/images/Steak.webp")
    #food4 = Food(id=4, name="Ribeye Steak", category="Main Course", recipe="12 oz prime cut with garlic mashed potatoes:", price=28.00, image="/static/images/Steak.webp")
    #food5 = Food(id=5, name="Vegetable Risotto", category="Main Course", recipe="Creamy Arborio rice with wild mushrooms:", price=18.00, image="/static/images/Steak.webp")
    #food6 = Food(id=6, name="Tiramisu", category="Dessert", recipe="Classic Italian dessert with mascarpone:", price=7.50, image="/static/images/Steak.webp")
    #food7 = Food(id=7, name="Cheesecake", category="Dessert", recipe="Creamy cheesecake with berry compote:", price=7.00, image="/static/images/Steak.webp")
    #food8 = Food(id=8, name="Red Wine (Glass)", category="Beverages", recipe="A selection of Italian reds:", price=10.00, image="/static/images/Steak.webp")
    #food9 = Food(id=9, name="White Wine (Glass)", category="Beverages", recipe="Crisp and refreshing:", price=9.00, image="/static/images/Steak.webp")
    #food10 = Food(id=10, name="Craft Beer", category="Beverages", recipe="Local artisan brews:", price=6.00, image="/static/images/Steak.webp")
    #food11 = Food(id=11, name="Espresso", category="Beverages", recipe="Strong and aromatic:", price=3.00, image="/static/images/Steak.webp")   
    

    #db.session.add(food1)
    #db.session.add(food2)
    #db.session.add(food3)
    #db.session.add(food4)
    #db.session.add(food5)
    #db.session.add(food6)
    #db.session.add(food7)
    #db.session.add(food8)
    #db.session.add(food9)
    #db.session.add(food10)
    #db.session.add(food11)
    #db.session.add(ship1)
    #db.session.add(ship2)
    #db.session.commit()

@app.route("/admin", methods=["GET"])
def admin():
    db_users = User.query.all()
    

    users = []
    for db_user in db_users:
        users.append({
            "username": db_user.username, 
            "id": db_user.id
        })

  

    return jsonify({
        'users': users, 
        
    })

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    
    admin_user = User.query.filter_by(username=username, password=password).first()

    if admin_user:
        
        return jsonify({'message': 'Success'})
    else:
        return jsonify({'message': 'Failed'})

@app.route("/menu", methods=["GET"])
def menu():
    db_food = Food.query.all()
    foods = []
    for food in db_food:
        foods.append({
            "category": food.category, 
            "name": food.name, 
            "recipe": food.recipe, 
            "price": food.price,
            "image": food.image
        })

    return jsonify({
        'foods': foods 
    })

@app.route('/register', methods=['POST'])
def register():
    json_data = request.get_json()
    match = Customers.query.filter_by(email=json_data['email']).first()
    if match:
        return jsonify({'Message': 'User already exists!'})

    try:
        
        new_customer = Customers(
            name=json_data['name'],
            email=json_data['email'],
            phone_number=json_data['phoneNumber'], # Use .get() for optional fields
            newsletter_signup=json_data['signUp']     # Use .get() with a default value
        )

        # Add the new instance to the database session
        db.session.add(new_customer)

        # Commit the transaction to save the data
        db.session.commit()

        # Return a success response
        return jsonify({'Message': 'Subscription successful!'}), 201

    except KeyError as e:
        # Handle cases where required keys might be missing from the JSON
        return jsonify({'Message': f'Missing required data field: {e}'}), 400
    except Exception as e:
        # Handle other database or server errors
        db.session.rollback() # Rollback changes if commit fails
        return jsonify({'Message': f'An error occurred: {str(e)}'}), 500
    

@app.route('/reserve', methods=['POST'])
def reserve():
    # extract the json variables
    json_data = request.get_json()
    numGuest= json_data['numGuest'] 
    reservationDate=json_data['reservationDate']
    timeSlot=json_data['timeSlot']
    customerEmail=json_data['customerEmail']
    phone_number=json_data['phoneNumber']
    customerName=json_data['customerName']  
    newsletter_signup=json_data['isChecked']     
       

    match = Reservations.query.filter_by(reservation_Date=reservationDate, time_slot=timeSlot)
    if match:
        noOfFreeTables = 30 - match.count()
        #return jsonify({'Message': 'available tables for the selected date and time slot. Please choose a different time.'+ str(noOfFreeTables)})
    else:
        noOfFreeTables = 30
        #return jsonify({'Message': 'No available tables for the selected date and time slot. Please choose a different time.'+ str(noOfFreeTables)})
    
    match1 = Reservations.query.filter_by(
        reservation_Date=reservationDate, 
        time_slot=timeSlot
    ).order_by(Reservations.table_number.desc()).first()

    nextFreeTableNumber = 0

    if match1:
        # If a result is found, you can access the tableNumber value
        nextFreeTableNumber = match1.table_number + 1 
        # Use top_table_number as needed
    else:
        # Handle the case where no matching reservation was found
        nextFreeTableNumber = 1 
    goAheadAndReserve = False
    noOfReservationsNeeded = 0
    if(int(numGuest) == 4 and noOfFreeTables >= 1):
       goAheadAndReserve = True 
       noOfReservationsNeeded = 1   
    elif(int(numGuest) == 8 and noOfFreeTables >= 2):
        goAheadAndReserve = True 
        noOfReservationsNeeded = 2   
    elif(int(numGuest) == 12 and noOfFreeTables >= 3):
        goAheadAndReserve = True 
        noOfReservationsNeeded = 3 
    #else:
        #return jsonify({'Message': 'No available tables for the selected date and time slot. Please choose a different time.'+ str(noOfFreeTables)})
    
    if(goAheadAndReserve):

        # check if customer already exists
        retrievedID = 0

        matchCustomer = Customers.query.filter_by(email=customerEmail).first()
        if matchCustomer:
            retrievedID = matchCustomer.id
        else:
            # create new customer entry
            newCustomer = Customers(
                name=customerName,
                email=customerEmail,
                phone_number=phone_number,
                newsletter_signup=newsletter_signup
            )
            db.session.add(newCustomer)
            db.session.commit()
            retrievedID = newCustomer.id
        
        for i in range(noOfReservationsNeeded):
            reservation = Reservations(
                customer_id  = retrievedID, 
                reservation_Date = reservationDate,
                time_slot = timeSlot, 
                table_number = nextFreeTableNumber+i
            )
            db.session.add(reservation)
            db.session.commit()
        
        
        
        return jsonify({'Message': 'Success'})
    else:
        return jsonify({'Message': 'Fail'}) 
    
@app.route('/getSubscribers', methods=['GET'])
def get_subscribers():
    # Query customers who have signed up for the newsletter
    subscribers_list = Customers.query.filter_by(newsletter_signup=True).all()
    
    # Convert query results to a list of dictionaries for JSON serialization
    output = []
    for customer in subscribers_list:
        output.append({
            #'id': customer.id,
            'email': customer.email,
            #'name': customer.name,
            #'signUp': customer.signUp
        })
    
    return jsonify(output)


@app.route('/food', methods=['GET'])
def get_food_items():
    
    items= Food.query.all()
   
    # Convert list of tuples to list of dictionaries for easier handling in React
    food_list = []
    for item in items:
        food_list.append({
            'id': item.id,
            'category': item.category,
            'name': item.name,
            'recipe': item.recipe,
            'price': float(item.price),
            'image': item.image
        })
    return jsonify(food_list)



@app.route('/food/<int:item_id>', methods=['DELETE'])
def delete_food_item(item_id):
    # Use a try-except block to catch potential database errors
    try:
        # Construct the DELETE statement
        stmt = delete(Food).where(Food.id == item_id)
        
        # Execute the statement
        result = db.session.execute(stmt)
        
        # Commit the transaction to save changes to the database
        db.session.commit()

        # Check if any rows were actually deleted
        if result.rowcount == 0:
            abort(404, description=f"Item ID {item_id} not found.")

        # Return a success message
        return jsonify({'message': f'Item {item_id} deleted successfully'}), 200

    except exc.IntegrityError as e:
        # Handle cases where deletion is blocked by a foreign key constraint
        db.session.rollback() # Roll back the transaction in case of error
        print(f"Integrity Error: {e}")
        abort(400, description="Cannot delete item because it is referenced by other records (e.g., existing orders).")
    
    except Exception as e:
        # Handle other unexpected errors
        db.session.rollback()
        print(f"An unexpected error occurred: {e}")
        abort(500, description=f"An unexpected server error occurred: {str(e)}")

@app.route('/food/<int:item_id>', methods=['PUT'])
def update_food_item(item_id):
    data = request.get_json()
    
    # 1. Find the item in the database by its ID
    food_item = Food.query.get(item_id)
    
    if not food_item:
        return jsonify({'error': 'Item not found'}), 404

    try:
        # 2. Update the item's attributes with data from the frontend
        # You can iterate through the data dictionary to update dynamically:
        for key, value in data.items():
            if hasattr(food_item, key):
                setattr(food_item, key, value)
        
        # 3. Commit the changes to the database
        db.session.commit()
        
        return jsonify({'message': f'Item {item_id} updated successfully'})

    except Exception as e:
        # Rollback the transaction in case of an error
        db.session.rollback()
        print(f"Database error during update: {e}")
        return jsonify({'error': 'Database update failed'}), 500
    finally:
        # The session is typically managed by Flask-SQLAlchemy context, 
        # so explicit closing here is usually not necessary but won't hurt.
        # If you are using a manual session, you might use db.session.close() here.
        pass

@app.route('/food', methods=['POST']) # This route needs to accept POST requests
def add_food_item():
    data = request.get_json()

    if not data or 'name' not in data or 'price' not in data:
        return jsonify({'error': 'Missing required fields'}), 400

    try:
        new_item = Food(
            category=data.get('category', 'General'),
            name=data['name'],
            recipe=data.get('recipe', ''),
            price=data['price'],
            image=data.get('image', '')
        )
        
        # Add the new object to the session and commit
        db.session.add(new_item)
        db.session.commit()
        
        # Return the newly created item data including its new ID
        return jsonify({
            'message': 'Item added successfully',
            'item_id': new_item.id
        }), 201 # Use 201 Created status code

    except Exception as e:
        db.session.rollback()
        print(f"Database error during item addition: {e}")
        return jsonify({'error': 'Database insertion failed'}), 500
    


@app.route('/reservations', methods=['GET'])
def get_reservations():
    
    items= Reservations.query.all()
   
    # Convert list of tuples to list of dictionaries for easier handling in React
    Reservations_list = []
    for item in items:
        customer_name = item.customer.name if item.customer else "N/A"
        customer_email = item.customer.email if item.customer else "N/A"
        Reservations_list.append({
            'reservation_id': item.reservation_id,
            'customer_id': item.customer_id,
            'reservation_date': item.reservation_Date,
            'time_slot': item.time_slot,
            'table_number': float(item.table_number),
            'customer_name': customer_name,
            'customer_email': customer_email
            
        })
    return jsonify(Reservations_list)



@app.route('/reservations/<int:item_reservation_id>', methods=['DELETE'])
def delete_reservation(item_reservation_id):
    # Use a try-except block to catch potential database errors
    try:
        # Construct the DELETE statement
        stmt = delete(Reservations).where(Reservations.reservation_id == item_reservation_id)
        
        # Execute the statement
        result = db.session.execute(stmt)
        
        # Commit the transaction to save changes to the database
        db.session.commit()

        # Check if any rows were actually deleted
        if result.rowcount == 0:
            abort(404, description=f"Item ID {item_reservation_id} not found.")

        # Return a success message
        return jsonify({'message': f'Item {item_reservation_id} deleted successfully'}), 200

    except exc.IntegrityError as e:
        # Handle cases where deletion is blocked by a foreign key constraint
        db.session.rollback() # Roll back the transaction in case of error
        print(f"Integrity Error: {e}")
        abort(400, description="Cannot delete item because it is referenced by other records (e.g., existing orders).")
    
    except Exception as e:
        # Handle other unexpected errors
        db.session.rollback()
        print(f"An unexpected error occurred: {e}")
        abort(500, description=f"An unexpected server error occurred: {str(e)}")


if __name__ == '__main__':
    app.run(debug=True, port=5000)
    
  


