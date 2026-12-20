"""Test script to verify FastAPI app imports and routes."""

from app.main import app

print("=" * 60)
print("Xobiya ERP API - Import Test")
print("=" * 60)
print("App imported successfully")
print(f"Total routes: {len(app.routes)}")
print()

# Print route information
for r in app.routes:
    print(f"  {type(r).__name__}: {getattr(r, 'prefix', '')}")

print()
print("=" * 60)
print("Contacts module routes (prefix: /api/contacts)")
print("=" * 60)

# Find contacts routes
for r in app.routes:
    prefix = getattr(r, 'prefix', '')
    if '/contacts' in prefix or prefix == '/api/contacts':
        print(f"  {type(r).__name__}: {prefix}")