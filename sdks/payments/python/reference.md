# Reference
## System
<details><summary><code>client.system.<a href="src/postman_api_catalog_demo/system/client.py">get_health</a>() -> HealthResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.system.get_health()

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.system.<a href="src/postman_api_catalog_demo/system/client.py">get_open_api</a>() -> typing.Dict[str, typing.Any]</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.system.get_open_api()

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Payments
<details><summary><code>client.payments.<a href="src/postman_api_catalog_demo/payments/client.py">list_payments</a>() -> PaymentListResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.payments.list_payments()

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="src/postman_api_catalog_demo/payments/client.py">create_payment</a>(...) -> Payment</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.payments.create_payment(
    order_id="ord-001",
    amount=49.99,
    status="completed",
    currency="USD",
)

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**order_id:** `str` 
    
</dd>
</dl>

<dl>
<dd>

**amount:** `float` 
    
</dd>
</dl>

<dl>
<dd>

**status:** `typing.Optional[PaymentStatus]` 
    
</dd>
</dl>

<dl>
<dd>

**currency:** `typing.Optional[CurrencyCode]` 
    
</dd>
</dl>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="src/postman_api_catalog_demo/payments/client.py">get_payment</a>(...) -> Payment</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.payments.get_payment(
    id="pay-001",
)

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**id:** `str` — Payment identifier
    
</dd>
</dl>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="src/postman_api_catalog_demo/payments/client.py">update_payment</a>(...) -> Payment</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.payments.update_payment(
    id="pay-001",
    order_id="ord-002",
    amount=129.5,
    status="pending",
)

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**id:** `str` — Payment identifier
    
</dd>
</dl>

<dl>
<dd>

**order_id:** `str` 
    
</dd>
</dl>

<dl>
<dd>

**amount:** `float` 
    
</dd>
</dl>

<dl>
<dd>

**status:** `PaymentStatus` 
    
</dd>
</dl>

<dl>
<dd>

**currency:** `typing.Optional[CurrencyCode]` 
    
</dd>
</dl>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="src/postman_api_catalog_demo/payments/client.py">delete_payment</a>(...)</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.payments.delete_payment(
    id="pay-001",
)

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**id:** `str` — Payment identifier
    
</dd>
</dl>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="src/postman_api_catalog_demo/payments/client.py">patch_payment</a>(...) -> Payment</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.payments.patch_payment(
    id="pay-001",
)

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**id:** `str` — Payment identifier
    
</dd>
</dl>

<dl>
<dd>

**order_id:** `typing.Optional[str]` 
    
</dd>
</dl>

<dl>
<dd>

**amount:** `typing.Optional[float]` 
    
</dd>
</dl>

<dl>
<dd>

**status:** `typing.Optional[PaymentStatus]` 
    
</dd>
</dl>

<dl>
<dd>

**currency:** `typing.Optional[CurrencyCode]` 
    
</dd>
</dl>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Refunds
<details><summary><code>client.refunds.<a href="src/postman_api_catalog_demo/refunds/client.py">refund_payment</a>(...) -> Payment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Refunds a payment by ID. On success, the Payments service asynchronously publishes a `payment.refunded` event to the external **Payment Refund Webhook API** (not part of this backend).
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```python
from postman_api_catalog_demo import PostmanApiCatalogDemoApi
from postman_api_catalog_demo.environment import PostmanApiCatalogDemoApiEnvironment

client = PostmanApiCatalogDemoApi(
    environment=PostmanApiCatalogDemoApiEnvironment.DEFAULT,
)

client.refunds.refund_payment(
    payment_id="pay-001",
    reason="customer_request",
)

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**payment_id:** `str` 
    
</dd>
</dl>

<dl>
<dd>

**reason:** `typing.Optional[str]` 
    
</dd>
</dl>

<dl>
<dd>

**request_options:** `typing.Optional[RequestOptions]` — Request-specific configuration.
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

