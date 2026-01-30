#!/usr/bin/env python3
"""
Portfolio Backend API Test Suite
Tests the contact form API endpoints and validation
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from environment
BACKEND_URL = "https://tech-folio-77.preview.emergentagent.com"

class PortfolioAPITester:
    def __init__(self, base_url):
        self.base_url = base_url
        self.session = requests.Session()
        self.test_results = []
        
    def log_test(self, test_name, success, details):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"   Details: {details}")
        
        self.test_results.append({
            'test': test_name,
            'success': success,
            'details': details,
            'timestamp': datetime.now().isoformat()
        })
        
    def test_root_endpoint(self):
        """Test GET /api/ endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/")
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "Portfolio Backend API" in data["message"]:
                    self.log_test("Root Endpoint", True, f"Status: {response.status_code}, Response: {data}")
                    return True
                else:
                    self.log_test("Root Endpoint", False, f"Unexpected response format: {data}")
                    return False
            else:
                self.log_test("Root Endpoint", False, f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Root Endpoint", False, f"Exception: {str(e)}")
            return False
    
    def test_valid_contact_submission(self):
        """Test POST /api/contact with valid data"""
        try:
            contact_data = {
                "name": "John Doe",
                "email": "john.doe@example.com",
                "subject": "Test Inquiry",
                "message": "This is a test message to verify the contact form is working properly."
            }
            
            response = self.session.post(
                f"{self.base_url}/api/contact",
                json=contact_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "Thank you" in data.get("message", ""):
                    self.log_test("Valid Contact Submission", True, 
                                f"Status: {response.status_code}, Success: {data.get('success')}")
                    return True
                else:
                    self.log_test("Valid Contact Submission", False, 
                                f"Unexpected response format: {data}")
                    return False
            else:
                self.log_test("Valid Contact Submission", False, 
                            f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Valid Contact Submission", False, f"Exception: {str(e)}")
            return False
    
    def test_invalid_email_submission(self):
        """Test POST /api/contact with invalid email"""
        try:
            contact_data = {
                "name": "John Doe",
                "email": "invalid-email-format",
                "subject": "Test Inquiry",
                "message": "This is a test message with invalid email."
            }
            
            response = self.session.post(
                f"{self.base_url}/api/contact",
                json=contact_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 422:
                data = response.json()
                self.log_test("Invalid Email Validation", True, 
                            f"Status: {response.status_code}, Validation error caught")
                return True
            else:
                self.log_test("Invalid Email Validation", False, 
                            f"Expected 422, got {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Invalid Email Validation", False, f"Exception: {str(e)}")
            return False
    
    def test_missing_fields_submission(self):
        """Test POST /api/contact with missing required fields"""
        try:
            # Test with missing name field
            contact_data = {
                "email": "john.doe@example.com",
                "subject": "Test Inquiry",
                "message": "This is a test message with missing name field."
            }
            
            response = self.session.post(
                f"{self.base_url}/api/contact",
                json=contact_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 422:
                data = response.json()
                self.log_test("Missing Fields Validation", True, 
                            f"Status: {response.status_code}, Validation error caught for missing name")
                return True
            else:
                self.log_test("Missing Fields Validation", False, 
                            f"Expected 422, got {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Missing Fields Validation", False, f"Exception: {str(e)}")
            return False
    
    def test_message_too_short(self):
        """Test POST /api/contact with message less than 10 characters"""
        try:
            contact_data = {
                "name": "John Doe",
                "email": "john.doe@example.com",
                "subject": "Test Inquiry",
                "message": "Short"  # Only 5 characters, should fail validation
            }
            
            response = self.session.post(
                f"{self.base_url}/api/contact",
                json=contact_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 422:
                data = response.json()
                self.log_test("Message Too Short Validation", True, 
                            f"Status: {response.status_code}, Validation error caught for short message")
                return True
            else:
                self.log_test("Message Too Short Validation", False, 
                            f"Expected 422, got {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Message Too Short Validation", False, f"Exception: {str(e)}")
            return False
    
    def test_get_all_contacts(self):
        """Test GET /api/contacts endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/contacts")
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "data" in data:
                    contact_count = len(data["data"])
                    self.log_test("Get All Contacts", True, 
                                f"Status: {response.status_code}, Found {contact_count} contacts")
                    return True
                else:
                    self.log_test("Get All Contacts", False, 
                                f"Unexpected response format: {data}")
                    return False
            else:
                self.log_test("Get All Contacts", False, 
                            f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Get All Contacts", False, f"Exception: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all test cases"""
        print(f"🚀 Starting Portfolio Backend API Tests")
        print(f"📍 Backend URL: {self.base_url}")
        print("=" * 60)
        
        tests = [
            self.test_root_endpoint,
            self.test_valid_contact_submission,
            self.test_invalid_email_submission,
            self.test_missing_fields_submission,
            self.test_message_too_short,
            self.test_get_all_contacts
        ]
        
        passed = 0
        total = len(tests)
        
        for test in tests:
            try:
                if test():
                    passed += 1
            except Exception as e:
                print(f"❌ Test {test.__name__} failed with exception: {e}")
        
        print("=" * 60)
        print(f"📊 Test Results: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 All tests passed!")
            return True
        else:
            print(f"⚠️  {total - passed} tests failed")
            return False
    
    def get_summary(self):
        """Get test summary"""
        passed = sum(1 for result in self.test_results if result['success'])
        total = len(self.test_results)
        
        summary = {
            'total_tests': total,
            'passed': passed,
            'failed': total - passed,
            'success_rate': f"{(passed/total*100):.1f}%" if total > 0 else "0%",
            'results': self.test_results
        }
        
        return summary


def main():
    """Main test execution"""
    print("Portfolio Backend API Test Suite")
    print("=" * 50)
    
    tester = PortfolioAPITester(BACKEND_URL)
    success = tester.run_all_tests()
    
    # Print detailed summary
    summary = tester.get_summary()
    print(f"\n📋 Detailed Summary:")
    print(f"   Total Tests: {summary['total_tests']}")
    print(f"   Passed: {summary['passed']}")
    print(f"   Failed: {summary['failed']}")
    print(f"   Success Rate: {summary['success_rate']}")
    
    # Exit with appropriate code
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()