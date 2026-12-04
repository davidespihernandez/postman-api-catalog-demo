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

## Users
<details><summary><code>client.users.<a href="src/postman_api_catalog_demo/users/client.py">list_users</a>() -> UserListResponse</code></summary>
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

client.users.list_users()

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

<details><summary><code>client.users.<a href="src/postman_api_catalog_demo/users/client.py">create_user</a>(...) -> User</code></summary>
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

client.users.create_user(
    name="QA Test User",
    email="qa.test@example.com",
    role="customer",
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

**name:** `str` 
    
</dd>
</dl>

<dl>
<dd>

**email:** `str` 
    
</dd>
</dl>

<dl>
<dd>

**role:** `typing.Optional[UserRole]` 
    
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

<details><summary><code>client.users.<a href="src/postman_api_catalog_demo/users/client.py">get_user</a>(...) -> User</code></summary>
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

client.users.get_user(
    id="usr-001",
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

**id:** `str` — User identifier
    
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

<details><summary><code>client.users.<a href="src/postman_api_catalog_demo/users/client.py">update_user</a>(...) -> User</code></summary>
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

client.users.update_user(
    id="usr-001",
    name="QA Updated User",
    email="qa.updated@example.com",
    role="customer",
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

**id:** `str` — User identifier
    
</dd>
</dl>

<dl>
<dd>

**name:** `str` 
    
</dd>
</dl>

<dl>
<dd>

**email:** `str` 
    
</dd>
</dl>

<dl>
<dd>

**role:** `UserRole` 
    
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

<details><summary><code>client.users.<a href="src/postman_api_catalog_demo/users/client.py">delete_user</a>(...)</code></summary>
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

client.users.delete_user(
    id="usr-001",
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

**id:** `str` — User identifier
    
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

<details><summary><code>client.users.<a href="src/postman_api_catalog_demo/users/client.py">patch_user</a>(...) -> User</code></summary>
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

client.users.patch_user(
    id="usr-001",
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

**id:** `str` — User identifier
    
</dd>
</dl>

<dl>
<dd>

**name:** `typing.Optional[str]` 
    
</dd>
</dl>

<dl>
<dd>

**email:** `typing.Optional[str]` 
    
</dd>
</dl>

<dl>
<dd>

**role:** `typing.Optional[UserRole]` 
    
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

