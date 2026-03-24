import Time "mo:core/Time";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type BlogCategory = {
    #industryNews;
    #b2bPayments;
    #tradeFinance;
    #tips;
  };

  type TransactionStatus = {
    #pending;
    #inReview;
    #approved;
    #declined;
    #completed;
    #canceled;
  };

  type TransactionInquiry = {
    id : Nat;
    buyerName : Text;
    buyerEmail : Text;
    supplierName : Text;
    supplierEmail : Text;
    amount : Nat;
    currency : Text;
    description : Text;
    status : TransactionStatus;
    createdAt : Time.Time;
    updatedAt : Time.Time;
    createdBy : Principal;
  };

  module TransactionInquiry {
    public func compare(a : TransactionInquiry, b : TransactionInquiry) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  type BlogPost = {
    id : Nat;
    title : Text;
    slug : Text;
    content : Text;
    category : BlogCategory;
    author : Text;
    publishedAt : Time.Time;
    summary : Text;
  };

  module BlogPost {
    public func compare(a : BlogPost, b : BlogPost) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  type Testimonial = {
    id : Nat;
    name : Text;
    company : Text;
    role : Text;
    message : Text;
    rating : Nat;
  };

  module Testimonial {
    public func compare(a : Testimonial, b : Testimonial) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    submittedAt : Time.Time;
  };

  module ContactSubmission {
    public func compare(a : ContactSubmission, b : ContactSubmission) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  var blogPostIdCounter = 1;
  var transactionInquiryIdCounter = 1;
  var testimonialIdCounter = 1;
  var contactSubmissionIdCounter = 1;

  let blogPosts = Map.empty<Nat, BlogPost>();
  let testimonials = Map.empty<Nat, Testimonial>();
  let contactSubmissions = Map.empty<Nat, ContactSubmission>();
  let transactionInquiries = Map.empty<Nat, TransactionInquiry>();

  module UserProfile {
    public func compare(a : UserProfile, b : UserProfile) : Order.Order {
      Text.compare(a.email, b.email);
    };
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    companyName : Text;
    phone : Text;
    email : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getAllUserProfiles() : async [UserProfile] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all user profiles");
    };
    userProfiles.values().toArray().sort();
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      id = contactSubmissionIdCounter;
      name;
      email;
      phone;
      message;
      submittedAt = Time.now();
    };
    contactSubmissions.add(contactSubmissionIdCounter, submission);
    contactSubmissionIdCounter += 1;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    contactSubmissions.values().toArray().sort();
  };

  public shared ({ caller }) func addBlogPost(title : Text, slug : Text, content : Text, category : BlogCategory, author : Text, summary : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add blog posts");
    };
    let newPost : BlogPost = {
      id = blogPostIdCounter;
      title;
      slug;
      content;
      category;
      author;
      publishedAt = Time.now();
      summary;
    };
    blogPosts.add(blogPostIdCounter, newPost);
    blogPostIdCounter += 1;
  };

  public shared ({ caller }) func updateBlogPost(id : Nat, post : BlogPost) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update blog posts");
    };
    if (not blogPosts.containsKey(id)) {
      Runtime.trap("Blog post does not exist");
    };
    blogPosts.add(id, post);
  };

  public shared ({ caller }) func deleteBlogPost(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete blog posts");
    };
    if (not blogPosts.containsKey(id)) {
      Runtime.trap("Blog post does not exist");
    };
    blogPosts.remove(id);
  };

  public shared ({ caller }) func deleteContactSubmission(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete contact submissions");
    };
    if (not contactSubmissions.containsKey(id)) {
      Runtime.trap("Contact submission does not exist");
    };
    contactSubmissions.remove(id);
  };

  public query ({ caller }) func getAllBlogPosts() : async [BlogPost] {
    blogPosts.values().toArray().sort();
  };

  public query ({ caller }) func getAllTestimonials() : async [Testimonial] {
    testimonials.values().toArray().sort();
  };

  public query ({ caller }) func getAllTransactionInquiries() : async [TransactionInquiry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view transaction inquiries");
    };
    let userInquiries = transactionInquiries.values().toArray().filter(
      func(inquiry : TransactionInquiry) : Bool {
        if (AccessControl.isAdmin(accessControlState, caller)) {
          true
        } else {
          inquiry.createdBy == caller
        }
      }
    );
    userInquiries.sort();
  };

  public shared ({ caller }) func addTestimonial(name : Text, company : Text, role : Text, message : Text, rating : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add testimonials");
    };
    let newTestimonial : Testimonial = {
      id = testimonialIdCounter;
      name;
      company;
      role;
      message;
      rating;
    };
    testimonials.add(testimonialIdCounter, newTestimonial);
    testimonialIdCounter += 1;
  };

  public shared ({ caller }) func createTransactionInquiry(buyerName : Text, buyerEmail : Text, supplierName : Text, supplierEmail : Text, amount : Nat, currency : Text, description : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create transaction inquiries");
    };
    let inquiry : TransactionInquiry = {
      id = transactionInquiryIdCounter;
      buyerName;
      buyerEmail;
      supplierName;
      supplierEmail;
      amount;
      currency;
      description;
      status = #pending;
      createdAt = Time.now();
      updatedAt = Time.now();
      createdBy = caller;
    };
    transactionInquiries.add(transactionInquiryIdCounter, inquiry);
    transactionInquiryIdCounter += 1;
    inquiry.id;
  };

  public shared ({ caller }) func updateTransactionStatus(inquiryId : Nat, newStatus : TransactionStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update transaction status");
    };
    let inquiry = switch (transactionInquiries.get(inquiryId)) {
      case (null) { Runtime.trap("Transaction inquiry not found") };
      case (?inquiry) { inquiry };
    };
    let updatedInquiry : TransactionInquiry = {
      id = inquiry.id;
      buyerName = inquiry.buyerName;
      buyerEmail = inquiry.buyerEmail;
      supplierName = inquiry.supplierName;
      supplierEmail = inquiry.supplierEmail;
      amount = inquiry.amount;
      currency = inquiry.currency;
      description = inquiry.description;
      status = newStatus;
      createdAt = inquiry.createdAt;
      updatedAt = Time.now();
      createdBy = inquiry.createdBy;
    };
    transactionInquiries.add(inquiryId, updatedInquiry);
  };
};
